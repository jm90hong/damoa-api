# Damoa API

Node.js와 Prisma를 사용한 REST API 서버입니다.

## 환경 설정

### 1. 환경 변수 설정

프로젝트 루트에 `.env` 파일을 생성하고 다음 내용을 추가하세요:

```env
# AWS MariaDB 서버 연결 설정
DATABASE_URL="mysql://username:password@your-aws-mariadb-endpoint:3306/database_name"

# 예시:
# DATABASE_URL="mysql://admin:mypassword@your-rds-instance.region.rds.amazonaws.com:3306/damoa_db"

# 추가 환경 변수들
NODE_ENV="development"
PORT=3000
```

### 2. AWS MariaDB 연결 정보

AWS MariaDB 서버에서 다음 정보를 확인하세요:

- **호스트명**: RDS 인스턴스의 엔드포인트
- **포트**: 일반적으로 3306 (MariaDB 기본 포트)
- **사용자명**: 데이터베이스 사용자명
- **비밀번호**: 데이터베이스 비밀번호
- **데이터베이스명**: 사용할 데이터베이스 이름

### 3. 데이터베이스 초기화

환경 변수를 설정한 후 다음 명령어를 실행하세요:

```bash
# Prisma 클라이언트 생성
npx prisma generate

# 데이터베이스 마이그레이션 실행
npx prisma db push

# 또는 스키마를 기반으로 마이그레이션 파일 생성
npx prisma migrate dev --name init
```

## 개발 서버 실행

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev
```

## 프로덕션 빌드

```bash
# TypeScript 컴파일
npm run build

# 프로덕션 서버 실행
npm start
```

## 데이터베이스 관리

```bash
# Prisma Studio 실행 (데이터베이스 GUI)
npx prisma studio

# 데이터베이스 상태 확인
npx prisma db pull
``` 