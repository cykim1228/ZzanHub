# 짠허브 (ZzanHub)

짠짠이 만든 서비스를 한곳에 모은 첫 화면입니다. 서비스마다 저장소와 배포는 따로 두고, 이 저장소는 첫 화면과 주소 연결만 맡습니다.

| 주소 | 서비스 | 저장소 |
|---|---|---|
| `/` | 짠허브 첫 화면 | 이 저장소 |
| `/zzannae-air/` | 짠내항공 | [ZzannaeAir](https://github.com/cykim1228/ZzannaeAir) |
| `/moyeorock` | 모여락 | [MoyeoRock](https://github.com/cykim1228/MoyeoRock) |
| `/meepick` | 미픽 | [MeePick](https://github.com/cykim1228/MeePick) |
| `/zzandeal/` | 짠딜 | [ZzanDeal](https://github.com/cykim1228/ZzanDeal) |

## 서비스를 추가할 때

1. 서비스는 자기 저장소에서 따로 배포합니다.
2. `vercel.json`의 `rewrites`에 `/경로/:path*` → 그 서비스의 배포 주소를 추가합니다.
3. `index.html`의 서비스 카드와 사이트맵에 항목을 추가합니다.
4. 다른 서비스들의 푸터(짠짠 서비스 목록)에도 새 서비스를 추가합니다.
