echo "== avatar files =="; grep -rlE "avatar_changed_at|AvatarSetting|useMyAvatar|upload_preset" src
echo; echo "== AvatarSetting =="; cut -c1-170 src/pages/AvatarSetting.js
echo; echo "== useMyAvatar =="; cut -c1-170 src/lib/useMyAvatar.js
echo; echo "== cloudinary =="; cut -c1-170 src/lib/cloudinary.js
echo; echo "== img helper =="; cut -c1-150 src/lib/img.js
echo; echo "== env names used =="; grep -rhoE "process\.env\.[A-Z_0-9]+" src | sort | uniq -c
