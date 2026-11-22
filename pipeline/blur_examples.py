"""
Blurred example frames for slides, the report and the website (step 5, by hand for a few frames).

EgoBlur is not installed, and only a handful of frames are published, so the boxes are drawn by
hand after looking at each frame: licence plates, people, and company names on vehicles shown
double parking (a slide about violations should not name an operator). YOLO11 also blurs every
person it finds, as a safety net. Check every output by eye before publishing.

Output: figures/frames/<frame_id>.jpg, figures/examples.png (three of the confirmed events) and
figures/unsampled.png (one block outside the sample, to show what the sample count leaves out).

Usage:
    python pipeline/blur_examples.py
"""
import cv2
import geopandas as gpd
import matplotlib
import matplotlib.pyplot as plt
from ultralytics import YOLO

from common import DERIVED, ROOT
from detect import MODEL

matplotlib.use("Agg")
OUT = ROOT / "figures" / "frames"
PAD = 6   # px added around each box

# frame_id -> (caption, [(x0, y0, x1, y1), ...] in the frame's own pixels)
EXAMPLES = {
    "20261111_L_2_000631": ("Box truck double parked, De Maisonneuve (left camera, Nov 11)",
                            [(398, 100, 452, 134),      # truck plate
                             (388, 140, 722, 352),      # company name, phone and address, rear
                             (742, 100, 890, 480),      # company name, side
                             (1160, 470, 1205, 492)]),  # car plate
    "20261113_R_1_000505": ("Pickup, trailer and loader in the lane, Sainte-Catherine (right camera, Nov 13)",
                            [(905, 375, 1000, 470),     # company name on the loader
                             (1090, 410, 1145, 445),    # loader sticker
                             (40, 455, 125, 475)]),     # plate area, white van
    "20261111_F_2_000464": ("Box truck stopped in the lane ahead, Crescent (forward camera, Nov 11)",
                            [(1024, 788, 1088, 826),    # SUV plate
                             (180, 795, 215, 818),      # pickup plate
                             (360, 755, 420, 825),      # white SUV plate
                             (455, 778, 500, 806),      # box truck plate (far)
                             (1160, 715, 1210, 790)]),  # pedestrian
}

# De Maisonneuve, Drummond to Stanley, south side: no stopping at any time (sign AD-TT). Not a
# sampled face, so never sent to the VLM or reviewed, and not in the 9 events
UNSAMPLED = {
    "20261111_L_1_000107": ("09:10. Beverage trailer unloading kegs, worker with a dolly",
                            [(240, 0, 545, 170),        # company name on the trailer
                             (995, 300, 1090, 410),     # grocery truck ahead, ad and plate
                             (1135, 390, 1185, 415)]),  # van plate
    "20261111_L_2_000725": ("10:03. Grocery delivery truck, cones out, same curb",
                            [(755, 200, 955, 325),      # company name and web address
                             (830, 370, 875, 398),      # truck plate
                             (1220, 398, 1280, 432)]),  # car plate
}


def blur(img, boxes):
    h, w = img.shape[:2]
    for x0, y0, x1, y1 in boxes:
        x0, y0, x1, y1 = max(0, x0 - PAD), max(0, y0 - PAD), min(w, x1 + PAD), min(h, y1 + PAD)
        roi = img[y0:y1, x0:x1]
        k = max(31, (min(x1 - x0, y1 - y0) // 2) * 2 + 1)     # odd kernel, scaled to the box
        img[y0:y1, x0:x1] = cv2.GaussianBlur(cv2.GaussianBlur(roi, (k, k), 0), (k, k), 0)
    return img


def render(examples, yolo, paths):
    done = []
    for fid, (caption, boxes) in examples.items():
        img = cv2.imread(str(ROOT / paths[fid]))
        people = [tuple(map(int, b)) for b in yolo(img, classes=[0], conf=0.25, verbose=False)[0].boxes.xyxy.tolist()]
        img = blur(img, boxes + people)
        cv2.imwrite(str(OUT / f"{fid}.jpg"), img, [cv2.IMWRITE_JPEG_QUALITY, 88])
        done.append((fid, caption, img))
        print(f"-> figures/frames/{fid}.jpg  ({len(boxes)} hand boxes, {len(people)} people found)")
    return done


def panel(done, out, note, size):
    fig, axes = plt.subplots(1, len(done), figsize=size, facecolor="#fcfcfb")
    for ax, (fid, caption, img) in zip(axes, done):
        ax.imshow(cv2.cvtColor(img, cv2.COLOR_BGR2RGB), aspect="equal")
        ax.set_title(caption, fontsize=9.5, color="#0b0b0b", loc="left", wrap=True)
        ax.axis("off")
    fig.text(0.01, 0.02, note, fontsize=8.5, color="#8a8984")
    fig.subplots_adjust(left=0.01, right=0.99, top=0.88, bottom=0.07, wspace=0.03)
    fig.savefig(ROOT / "figures" / out, dpi=160)
    print(f"-> figures/{out}")


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    paths = gpd.read_file(DERIVED / "frames.gpkg", ignore_geometry=True).set_index("frame_id").path
    yolo = YOLO(str(MODEL))   # same weights as the pre-filter
    panel(render(EXAMPLES, yolo, paths), "examples.png", "Plates, people and company names blurred.", (16, 4.2))
    panel(render(UNSAMPLED, yolo, paths), "unsampled.png",
          "De Maisonneuve, Drummond to Stanley, south side, Nov 11 (left camera). No stopping at any time. "
          "Not a sampled block, so not in the 9 events. Plates, people and company names blurred.", (12, 4.0))


if __name__ == "__main__":
    main()
