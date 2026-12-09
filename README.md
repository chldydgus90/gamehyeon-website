# GAMEHYEON 공식 홈페이지

Firebase Authentication(Google 로그인) + Cloud Firestore를 사용하는 정적 웹사이트입니다.

## 구성
- `index.html`: 누구나 볼 수 있는 공개 채널 소개 페이지
- `admin.html`: 로그인한 관리자 전용 편집 화면
- `app.js`, `admin.js`: 공개 데이터 표시 및 관리자 편집 기능
- `firebase-config.js`: Firebase 웹 앱 설정
- `firestore.rules`: 공개 읽기 / 지정된 관리자만 쓰기 권한

## 1. Firebase 프로젝트 만들기
1. https://console.firebase.google.com/ 에서 프로젝트를 생성합니다.
2. 프로젝트 설정 > 내 앱에서 웹 앱을 등록합니다.
3. 표시되는 Firebase 설정값을 `firebase-config.js`에 입력합니다.
4. Authentication > 로그인 방법에서 Google을 활성화합니다.
5. Firestore Database를 생성합니다.

## 2. 관리자 계정 등록
1. Authentication에서 Google 로그인을 한 번 진행해 사용자 계정을 생성합니다.
2. Authentication > 사용자에서 해당 계정의 UID를 복사합니다.
3. `firestore.rules`의 `REPLACE_WITH_ADMIN_UID`를 실제 UID로 바꿉니다.
4. Firestore > 규칙에 `firestore.rules` 내용을 게시합니다.

중요: UID를 바꾸지 않으면 쓰기 권한이 부여되지 않습니다. Firebase 설정값은 웹에 공개되는 클라이언트 설정이며, 보안은 반드시 Authentication과 Firestore Rules로 적용합니다.

## 3. 무료 배포 (GitHub Pages)
1. GitHub에 새 공개 저장소를 만들고 이 폴더의 파일을 업로드합니다.
2. 저장소 Settings > Pages로 이동합니다.
3. Build and deployment에서 Deploy from a branch를 선택합니다.
4. Branch `main`, folder `/ (root)`를 선택하고 Save를 누릅니다.
5. 배포가 완료되면 `https://계정명.github.io/저장소명/` 주소로 접속합니다.
6. Firebase Authentication > Settings > Authorized domains에 `계정명.github.io`를 추가합니다.

## 4. 사용
- 방문자는 메인 페이지에서 채널 소개와 링크를 확인합니다.
- 관리자는 `/admin.html`에 접속해 승인된 Google 계정으로 로그인합니다.
- 소개글 저장, 링크 추가 및 삭제가 가능합니다.

## 주의
- Firebase 설정과 관리자 UID 설정 전에는 실제 데이터 저장이 작동하지 않습니다.
- 관리자 계정 UID를 다른 사람에게 공유하지 마세요.
- 공개 페이지에 표시할 정보만 Firestore `site/public` 문서에 저장하세요.
