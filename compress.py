import os
import subprocess
import glob

ffmpeg_path = r"E:\booking3\ffmpeg-temp\ffmpeg-master-latest-win64-gpl\bin\ffmpeg.exe"
videos_dir = r"E:\booking3\public\videos"
public_dir = r"E:\booking3\public"

files = glob.glob(os.path.join(videos_dir, "*.mp4")) + glob.glob(os.path.join(public_dir, "*.mp4"))
files = [f for f in files if ".temp." not in f and not "test_out" in f]

for f in files:
    temp_file = f + ".temp.mp4"
    print(f"Compressing {os.path.basename(f)}...")
    cmd = [
        ffmpeg_path,
        "-y",
        "-nostdin",
        "-i", f,
        "-vf", "scale='min(1280,iw)':-2",
        "-vcodec", "libx264",
        "-crf", "35",
        "-preset", "veryfast",
        "-acodec", "aac",
        temp_file
    ]
    try:
        # Run with no stdin to prevent hanging
        subprocess.run(cmd, stdin=subprocess.DEVNULL, check=True)
        if os.path.exists(temp_file):
            os.remove(f)
            os.rename(temp_file, f)
            print(f"Success for {os.path.basename(f)}")
    except Exception as e:
        print(f"Error compressing {os.path.basename(f)}: {e}")

print("All done!")
