"""生成盲测图片。脚本内绝不打印随机码；随机码只写入图片和 probe_answer.txt。"""
import os
import secrets

from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
IMG_PATH = os.path.join(HERE, "probe_blind_test.png")
ANS_PATH = os.path.join(HERE, "probe_answer.txt")

ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"
code = "".join(secrets.choice(ALPHABET) for _ in range(6))

W, H = 960, 520
img = Image.new("RGB", (W, H), (250, 250, 248))
d = ImageDraw.Draw(img)


def font(size, bold=False):
    cands = [
        r"C:\Windows\Fonts\msyhbd.ttc" if bold else r"C:\Windows\Fonts\msyh.ttc",
        r"C:\Windows\Fonts\arialbd.ttf" if bold else r"C:\Windows\Fonts\arial.ttf",
        r"C:\Windows\Fonts\segoeui.ttf",
    ]
    for c in cands:
        if os.path.exists(c):
            try:
                return ImageFont.truetype(c, size)
            except Exception:
                pass
    return ImageFont.load_default()


f_code = font(88, bold=True)
f_mid = font(40)
f_cn = font(34)

# 图形：红色圆、蓝色矩形、绿色三角形、黄色小方块
d.ellipse((660, 40, 860, 240), fill=(214, 40, 40))
d.rectangle((60, 350, 330, 470), fill=(30, 90, 210))
d.polygon([(480, 470), (580, 300), (680, 470)], fill=(30, 150, 70))
d.rectangle((780, 380, 880, 470), fill=(240, 190, 20))

d.text((60, 40), "CODE: " + code, font=f_code, fill=(0, 0, 0))
d.text((60, 160), "BLIND TEST 2026-12-02", font=f_mid, fill=(60, 60, 60))
d.text((60, 230), "红色圆 蓝色矩形 绿色三角形", font=f_cn, fill=(40, 40, 40))

img.save(IMG_PATH)

with open(ANS_PATH, "w", encoding="utf-8") as f:
    f.write("CODE=" + code + "\n")
    f.write("TEXT1=CODE: " + code + "\n")
    f.write("TEXT2=BLIND TEST 2026-12-02\n")
    f.write("TEXT3=红色圆 蓝色矩形 绿色三角形\n")
    f.write("SHAPES=红色圆形(约660,40-860,240); 蓝色矩形(60,350-330,470); 绿色三角形 顶点(480,470),(580,300),(680,470); 黄色矩形(780,380-880,470); 背景米白(250,250,248)\n")

print("image and answer written")
