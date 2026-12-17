# Dwain More Liquid

Home Assistant용 밝은 터치 대시보드 카드입니다. HA에 등록된 방과 기기를 바탕으로 동작하며, 기존 대시보드를 교체하지 않습니다.

- 방: 상단 탭 또는 좌우로 밀어서 이동
- 날씨: 홈의 날씨 카드 안에서 위아래로 밀어서 오늘·주간 전환
- 방 정보: 탭 바로 아래에 온습도와 기기 상태, 그 아래에 종류별로 묶은 조작 카드
- 작은 화면이나 세로에서는 줄바꿈, 넓은 가로 화면에서는 열을 확장
- 날씨와 기기 상태는 로그인된 Home Assistant에서만 읽습니다. 저장소에 주소, 자격 증명 또는 집별 설정을 넣을 필요가 없습니다.

## HACS 설치

1. HACS 메뉴에서 **사용자 지정 저장소**를 열어 `https://github.com/cleverk2000-code/Dwain-more-liquid`를 추가하세요. 종류는 **Dashboard / 대시보드**입니다.
2. **Dwain More Liquid**를 다운로드하세요.
3. HA의 **설정 → 대시보드**에서 별도 대시보드를 만드세요. 해당 대시보드의 원시 구성 편집기에 [예제 YAML](example.yaml)을 적용하세요.
4. 기존 방과 기기는 HA 등록 정보를 바탕으로 자동으로 표시됩니다. 센서가 있는 방에만 해당 요약이 표시됩니다.

영어 UI: **HACS → Custom repositories → Dashboard**. 기본 대시보드나 기존 Dwains를 바꿀 필요는 없습니다.

## 집별 설정 (선택)

카드에 `weather_entity`를 지정하면 여러 날씨 엔티티 중 사용할 것을 고를 수 있습니다. `room_order`로 방 순서를 바꾸고 `hidden_areas`, `hidden_entities`로 제외할 항목을 지정할 수 있습니다. `area_overrides`와 `entity_overrides`로 이름·아이콘을 조정하거나 스위치의 표시 그룹을 지정할 수 있습니다. 구역 ID와 엔티티 ID는 각 Home Assistant 로컬 구성에만 적습니다.

Dwains More가 있으면 방의 미니 아이콘 설정을 읽어 사용합니다. 연동을 끄려면 카드에 `use_dwains_summary: false`를 넣으세요. Dwains More가 없어도 구역 레지스트리와 기본 상태 요약으로 동작합니다.

최신 Home Assistant에서 HACS 대신 **Marketplace**가 표시되면, **설정 → Marketplace → 사용자 지정 저장소 추가**에서 같은 공개 URL을 추가해 대시보드로 설치하세요.

## Dwains More 연동

Dwains More가 설치된 곳에서는 방별 숨김·비활성화·정렬 설정과 커스텀 카드에 명시된 엔티티를 읽어 반영합니다. Liquid는 기존 대시보드를 수정하지 않습니다. 방 탭을 탐색하는 동안에는 HA 상태가 갱신되어도 탭 목록의 위치를 유지합니다.

Dwains More의 에너지 기능과 함께 사용 중이면 홈에 CO₂와 전기·난방·온수·수도 요약이 나옵니다. 상세에서 일별·월별 그래프와 예상 요금을 볼 수 있습니다. 기존 Dwains More에서 설치된 집계 기능을 재사용하며, 해당 기능이 없는 HA에서는 지원되는 센서만 표시합니다.
