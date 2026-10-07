@echo off
set FFMPEG="E:\booking3\ffmpeg-temp\ffmpeg-master-latest-win64-gpl\bin\ffmpeg.exe"

echo Compressing 12280043_1920_1080_30fps.mp4
%FFMPEG% -y -nostdin -i "public\videos\12280043_1920_1080_30fps.mp4" -vf "scale='min(1280,iw)':-2" -vcodec libx264 -crf 35 -preset veryfast -acodec aac "public\videos\temp_12280043.mp4"
move /Y "public\videos\temp_12280043.mp4" "public\videos\12280043_1920_1080_30fps.mp4"

echo Compressing 12299107_1920_1080_30fps.mp4
%FFMPEG% -y -nostdin -i "public\videos\12299107_1920_1080_30fps.mp4" -vf "scale='min(1280,iw)':-2" -vcodec libx264 -crf 35 -preset veryfast -acodec aac "public\videos\temp_12299107.mp4"
move /Y "public\videos\temp_12299107.mp4" "public\videos\12299107_1920_1080_30fps.mp4"

echo Compressing about-hero-new.mp4
%FFMPEG% -y -nostdin -i "public\videos\about-hero-new.mp4" -vf "scale='min(1280,iw)':-2" -vcodec libx264 -crf 35 -preset veryfast -acodec aac "public\videos\temp_about.mp4"
move /Y "public\videos\temp_about.mp4" "public\videos\about-hero-new.mp4"

echo Compressing cloud_services_hero.mp4
%FFMPEG% -y -nostdin -i "public\videos\cloud_services_hero.mp4" -vf "scale='min(1280,iw)':-2" -vcodec libx264 -crf 35 -preset veryfast -acodec aac "public\videos\temp_cloud.mp4"
move /Y "public\videos\temp_cloud.mp4" "public\videos\cloud_services_hero.mp4"

echo Compressing hardware-hero.mp4
%FFMPEG% -y -nostdin -i "public\videos\hardware-hero.mp4" -vf "scale='min(1280,iw)':-2" -vcodec libx264 -crf 35 -preset veryfast -acodec aac "public\videos\temp_hardware.mp4"
move /Y "public\videos\temp_hardware.mp4" "public\videos\hardware-hero.mp4"

echo Compressing Modern_IT_hardware.mp4
%FFMPEG% -y -nostdin -i "public\videos\Modern_IT_hardware_workspace_setup_20260918152724.mp4" -vf "scale='min(1280,iw)':-2" -vcodec libx264 -crf 35 -preset veryfast -acodec aac "public\videos\temp_modern.mp4"
move /Y "public\videos\temp_modern.mp4" "public\videos\Modern_IT_hardware_workspace_setup_20260918152724.mp4"

echo Compressing network_management_hero.mp4
%FFMPEG% -y -nostdin -i "public\videos\network_management_hero.mp4" -vf "scale='min(1280,iw)':-2" -vcodec libx264 -crf 35 -preset veryfast -acodec aac "public\videos\temp_network.mp4"
move /Y "public\videos\temp_network.mp4" "public\videos\network_management_hero.mp4"

echo Compressing onsite_support_hero.mp4
%FFMPEG% -y -nostdin -i "public\videos\onsite_support_hero.mp4" -vf "scale='min(1280,iw)':-2" -vcodec libx264 -crf 35 -preset veryfast -acodec aac "public\videos\temp_onsite.mp4"
move /Y "public\videos\temp_onsite.mp4" "public\videos\onsite_support_hero.mp4"

echo Compressing remote_support_hero.mp4
%FFMPEG% -y -nostdin -i "public\videos\remote_support_hero.mp4" -vf "scale='min(1280,iw)':-2" -vcodec libx264 -crf 35 -preset veryfast -acodec aac "public\videos\temp_remote.mp4"
move /Y "public\videos\temp_remote.mp4" "public\videos\remote_support_hero.mp4"

echo Compressing Ribbons_forming.mp4
%FFMPEG% -y -nostdin -i "public\videos\Ribbons_forming_glowing_text_1080p_202609091807.mp4" -vf "scale='min(1280,iw)':-2" -vcodec libx264 -crf 35 -preset veryfast -acodec aac "public\videos\temp_ribbons.mp4"
move /Y "public\videos\temp_ribbons.mp4" "public\videos\Ribbons_forming_glowing_text_1080p_202609091807.mp4"

echo Compressing software_support_hero.mp4
%FFMPEG% -y -nostdin -i "public\videos\software_support_hero.mp4" -vf "scale='min(1280,iw)':-2" -vcodec libx264 -crf 35 -preset veryfast -acodec aac "public\videos\temp_software.mp4"
move /Y "public\videos\temp_software.mp4" "public\videos\software_support_hero.mp4"

echo Compressing unified_enterprise.mp4
%FFMPEG% -y -nostdin -i "public\videos\unified_enterprise_it_ecosystem.mp4" -vf "scale='min(1280,iw)':-2" -vcodec libx264 -crf 35 -preset veryfast -acodec aac "public\videos\temp_unified.mp4"
move /Y "public\videos\temp_unified.mp4" "public\videos\unified_enterprise_it_ecosystem.mp4"

echo Compressing digital_shield_protecting_it_inf.mp4
%FFMPEG% -y -nostdin -i "public\videos\digital_shield_protecting_it_inf.mp4" -vf "scale='min(1280,iw)':-2" -vcodec libx264 -crf 35 -preset veryfast -acodec aac "public\videos\temp_shield.mp4"
move /Y "public\videos\temp_shield.mp4" "public\videos\digital_shield_protecting_it_inf.mp4"

echo Compressing website_design_and_development_hero.mp4
%FFMPEG% -y -nostdin -i "public\videos\website_design_and_development_hero.mp4" -vf "scale='min(1280,iw)':-2" -vcodec libx264 -crf 35 -preset veryfast -acodec aac "public\videos\temp_website.mp4"
move /Y "public\videos\temp_website.mp4" "public\videos\website_design_and_development_hero.mp4"

echo Compressing test_out.mp4 (11851036)
move /Y "public\videos\test_out.mp4" "public\videos\11851036-hd_1920_1080_24fps.mp4"

echo Cleaning up temp files
del "public\videos\*.temp.mp4"

echo Compressing single file in public (if any)
if exist "public\Digital_security_shield_glowing_1080p_20260910230635.mp4" (
    %FFMPEG% -y -nostdin -i "public\Digital_security_shield_glowing_1080p_20260910230635.mp4" -vf "scale='min(1280,iw)':-2" -vcodec libx264 -crf 35 -preset veryfast -acodec aac "public\temp_digi.mp4"
    move /Y "public\temp_digi.mp4" "public\Digital_security_shield_glowing_1080p_20260910230635.mp4"
)

echo Done!
