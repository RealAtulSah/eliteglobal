$ffmpeg = "E:\booking3\ffmpeg-temp\ffmpeg-master-latest-win64-gpl\bin\ffmpeg.exe"
$files = @()
$files += Get-ChildItem -Path "public\videos" -Filter "*.mp4"
$files += Get-ChildItem -Path "public" -Filter "*.mp4"

foreach ($file in $files) {
    if ($file.Name -match ".temp.mp4" -or $file.Name -match "test_out") { continue }
    
    $tempFile = $file.DirectoryName + "\" + $file.BaseName + ".temp.mp4"
    Write-Host "Compressing $($file.Name)..."
    
    $args = @("-y", "-i", $file.FullName, "-vf", "scale='min(1280,iw)':-2", "-vcodec", "libx264", "-crf", "35", "-preset", "veryfast", "-acodec", "aac", $tempFile)
    
    Start-Process -FilePath $ffmpeg -ArgumentList $args -Wait -WindowStyle Hidden
    
    if (Test-Path $tempFile) {
        Remove-Item -Path $file.FullName -Force
        Rename-Item -Path $tempFile -NewName $file.Name -Force
        Write-Host "Success for $($file.Name)"
    } else {
        Write-Host "Failed to compress $($file.Name)"
    }
}
Write-Host "All videos compressed!"
