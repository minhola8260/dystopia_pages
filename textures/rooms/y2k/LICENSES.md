# Y2K 전시실 배포 에셋

원본 제작 기록은 2026-11-26의 `public/lookdev/rooms/y2k/LICENSES.md`에 있다. 전시실 전용 배포 파일은 `equipment.webp` 한 장이다. 공통 HDRI와 바닥 재질은 배포 사이트의 기존 공용 경로를 참조한다.

| 이름 | 공식 출처 | 제작자 | 라이선스 | 사용일 | 작업 내용 |
| --- | --- | --- | --- | --- | --- |
| 장비 표면 아틀라스 | 자체 제작, AssetLab/y2k/make_atlas.py | DYSTOPIA Y2K 룩뎁 작업 | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | 2026-11-26 | 로고 없는 랙·CRT·시계·체크리스트·매뉴얼·출력지 등을 16칸에 제작하고 1024×1024 무손실 WebP로 저장 |
| Concrete034 | [ambientCG](https://ambientcg.com/a/Concrete034) | Lennart Demes | [CC0 1.0](https://docs.ambientcg.com/license/) | 2026-11-26 | 공용 1K 컬러·노멀 원본을 재사용하고 이중 바닥에 회색 틴트와 일정한 거칠기 적용 |
| aircraft_workshop_01 | [Poly Haven](https://polyhaven.com/a/aircraft_workshop_01) | Oliksiy Yakovlyev | [CC0 1.0](https://polyhaven.com/license) | 2026-11-26 | 공용 1K HDR 원본을 간접광·반사용으로 재사용 |

제작 원본 `DYSTOPIA-AssetLab/y2k/make_atlas.py`는 Pillow로 각 셀을 그리고 무손실 WebP를 저장한다. 원본 출력·룩뎁 복사본·배포본의 SHA-256은 모두 `0eaad87d16ded6e16ecbf2ecaca89b06aadfa9c83616977a91c9cfdb62c04229`이다.

장비와 건축 모델은 전시실 전용 절차형 메시다. 날짜 표시와 연속용지 인쇄는 캔버스에서 그리며 전환 효과음은 Web Audio로 합성한다.
