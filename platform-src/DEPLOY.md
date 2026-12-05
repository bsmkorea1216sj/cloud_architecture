# 클라우드플랫폼개론 가이드북 소스

배포본은 `public/platform/`에 빌드 결과로 들어 있으며 https://bsmkorea1216sj.github.io/cloud_architecture/platform/ 에서 열립니다.

수정 후 다시 배포하려면:

```bash
cd platform-src
npm ci
VITE_BASE=/cloud_architecture/platform/ VITE_HASH_ROUTER=1 NODE_ENV=production npx vite build --outDir ../public/platform --emptyOutDir --sourcemap false
rm -f ../public/platform/404.html
```

별도 저장소(`cloud_platform`)로 옮길 때는 VITE_BASE·VITE_HASH_ROUTER 없이 `npm run build` 후 GitHub Pages(Actions)로 배포합니다.
