const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const ffmpegPath = path.resolve('ffmpeg-temp/ffmpeg-master-latest-win64-gpl/bin/ffmpeg.exe');

function findMp4Files(dir, fileList = []) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const filePath = path.join(dir, file);
        if (fs.statSync(filePath).isDirectory()) {
            findMp4Files(filePath, fileList);
        } else if (filePath.endsWith('.mp4') && !filePath.includes('.temp.mp4')) {
            fileList.push(filePath);
        }
    }
    return fileList;
}

let files = findMp4Files(path.resolve('public/videos'));
const rootPublicFiles = fs.readdirSync(path.resolve('public'))
    .filter(f => f.endsWith('.mp4') && !f.includes('.temp.mp4'))
    .map(f => path.join(path.resolve('public'), f));
files = files.concat(rootPublicFiles);

for (const file of files) {
    const tempFile = file + '.temp.mp4';
    console.log(`Compressing ${path.basename(file)}...`);
    try {
        // Run ffmpeg synchronously, pipe output to inherit so it doesn't hang
        execSync(`"${ffmpegPath}" -y -nostdin -i "${file}" -vf "scale='min(1280,iw)':-2" -vcodec libx264 -crf 35 -preset veryfast -acodec aac "${tempFile}"`, { stdio: 'inherit' });
        
        if (fs.existsSync(tempFile)) {
            fs.unlinkSync(file);
            fs.renameSync(tempFile, file);
            console.log(`Successfully compressed ${path.basename(file)}`);
        }
    } catch (err) {
        console.error(`Error compressing ${path.basename(file)}:`, err.message);
    }
}
console.log('All done!');
