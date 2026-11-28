#!/bin/sh
# Prepare fora do build. O nome final só é criado após uma conversão completa.
set -eu
if [ "$#" -ne 3 ]; then
  echo 'Uso: sh scripts/preparar-midia.sh video|audio|capa entrada saida' >&2
  exit 2
fi
kind=$1
input=$2
output=$3
if [ -e "$output" ]; then
  echo "O arquivo já existe: $output" >&2
  exit 1
fi
workdir=$(mktemp -d "$(dirname "$output")/.coiab-midia.XXXXXX")
trap 'rm -rf "$workdir"' EXIT
case "$kind" in
  video)
    file="$workdir/video.mp4"
    ffmpeg -v error -i "$input" -map 0:v:0 -map '0:a:0?' -map_metadata -1 -map_chapters -1 \
      -vf "scale='min(1280,iw)':'min(720,ih)':force_original_aspect_ratio=decrease:force_divisible_by=2" \
      -c:v libx264 -pix_fmt yuv420p -crf 24 -c:a aac -b:a 96k -movflags +faststart "$file" ;;
  audio)
    file="$workdir/audio.mp3"
    ffmpeg -v error -i "$input" -map 0:a:0 -map_metadata -1 -map_chapters -1 -vn -c:a libmp3lame -b:a 96k "$file" ;;
  capa)
    file="$workdir/capa.webp"
    if ffmpeg -v quiet -encoders | grep -qw libwebp; then
      ffmpeg -v error -i "$input" -map 0:v:0 -map_metadata -1 -vf "scale='min(1200,iw)':-2" -frames:v 1 -c:v libwebp -quality 82 "$file"
    else
      ffmpeg -v error -i "$input" -map 0:v:0 -map_metadata -1 -vf "scale='min(1200,iw)':-2" -frames:v 1 "$workdir/capa.png"
      cwebp -quiet -q 82 "$workdir/capa.png" -o "$file"
    fi ;;
  *) echo 'Escolha video, audio ou capa.' >&2; exit 2 ;;
esac
ln "$file" "$output"
