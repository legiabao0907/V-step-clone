# 📊 Báo Cáo Dự Án: VSTEP - Luyện Thi Ngoại Ngữ

> **Ngày báo cáo:** 18/06/2026  
> **Tác giả:** Hệ thống phân tích tự động  
> **Mục đích:** Báo cáo kiến trúc, tính năng, use case, đặc tả, sequence diagram & class/ERD

---

## 📦 MỤC LỤC

1. [Tech Stack](#1-tech-stack)
2. [Danh Sách Tính Năng](#2-danh-sách-tính-năng)
3. [API Endpoints](#3-api-endpoints)
4. [Use Case Diagram](#4-use-case-diagram)
5. [Đặc Tả Use Case](#5-đặc-tả-use-case)
6. [Sequence Diagrams](#6-sequence-diagrams)
7. [Class Diagram (Frontend)](#7-class-diagram-frontend)
8. [Entity Relationship Diagram (ERD)](#8-entity-relationship-diagram-erd)
9. [Cấu Trúc Thư Mục](#9-cấu-trúc-thư-mục)
10. [Kiến Trúc Tổng Quan](#10-kiến-trúc-tổng-quan)

---

## 1. TECH STACK

### 🖥️ Frontend (Client)

| Công Nghệ | Phiên Bản | Mục Đích |
|-----------|-----------|----------|
| **React** | ^19.2.0 | Thư viện UI chính |
| **TypeScript** | ~5.9.3 | Ngôn ngữ lập trình |
| **Vite** | ^7.3.1 | Build tool & Dev server |
| **Redux Toolkit** | ^2.11.2 | Quản lý state toàn cục |
| **React-Redux** | ^9.2.0 | Kết nối Redux với React |
| **React Router DOM** | ^7.13.1 | Điều hướng SPA |
| **Axios** | ^1.13.6 | HTTP Client |
| **TailwindCSS** | ^4.2.1 | CSS Utility Framework |
| **Lucide React** | ^0.577.0 | Icon library |
| **ESLint** | ^9.39.1 | Linter |

### ⚙️ Backend (Server)

| Công Nghệ | Phiên Bản | Mục Đích |
|-----------|-----------|----------|
| **Node.js** | — | Runtime |
| **Express** | ^5.2.1 | Web framework |
| **TypeScript** | 5.7.3 | Ngôn ngữ lập trình |
| **MongoDB** (Mongoose) | ^9.2.4 | NoSQL Database + ODM |
| **Redis** | ^5.11.0 | Session Store + Cache |
| **JWT** (jsonwebtoken) | ^9.0.3 | Access/Refresh Token |
| **bcrypt** | ^6.0.0 | Hash mật khẩu |
| **cookie-parser** | ^1.4.7 | Parse HTTP Cookies |
| **cors** | ^2.8.6 | Cross-Origin Resource Sharing |
| **dotenv** | ^17.3.1 | Biến môi trường |
| **uuid** | ^13.0.0 | Sinh Session ID |
| **nodemon** | ^3.1.14 | Hot-reload khi dev |

---

## 2. DANH SÁCH TÍNH NĂNG

### ✅ Đã triển khai

| # | Tính Năng | Mô tả | Trạng Thái |
|---|-----------|-------|------------|
| **F01** | **Đăng ký tài khoản** | Người dùng tạo tài khoản với username, email, phone, password, fullName. Validate phone (chỉ số), confirm password, trùng lặp username/email/phone | ✅ Hoàn thiện |
| **F02** | **Đăng nhập** | Xác thực bằng username + password. Tạo session, cấp Access Token + Refresh Token (httpOnly cookie). Hỗ trợ Single Session (kick thiết bị cũ) | ✅ Hoàn thiện |
| **F03** | **Đăng xuất** | Xóa session Redis + clear refreshToken trong DB + xóa cookie | ✅ Hoàn thiện |
| **F04** | **Xem thông tin người dùng** | Lấy thông tin user hiện tại (cần JWT) | ✅ Hoàn thiện |
| **F05** | **Cập nhật profile** | Cho phép sửa fullName, email, phoneNumber, avatar, bio | ✅ Hoàn thiện |
| **F06** | **Protected Route** | Middleware kiểm tra JWT, tự động gia hạn session (Sliding Expiration). Phân biệt session hết hạn vs bị kick | ✅ Hoàn thiện |
| **F07** | **Single Session / Kick Session** | Khi đăng nhập thiết bị mới, thiết bị cũ bị kick. Thông báo rõ ràng cho user | ✅ Hoàn thiện |
| **F08** | **Modal Login/Register** | Form đăng nhập/đăng ký dạng modal overlay từ bất kỳ trang nào | ✅ Hoàn thiện |
| **F09** | **Trang chủ Landing Page** | Giới thiệu khóa học VSTEP, CTA "Luyện thi ngay" | ✅ Hoàn thiện |
| **F10** | **Trang Profile** | Dashboard cá nhân với sidebar, thông tin tài khoản, thời lượng online, hoạt động gần đây | ✅ Hoàn thiện |
| **F11** | **Auto Logout khi mất session** | Axios interceptor bắt 401 → dispatch event → Redux logout | ✅ Hoàn thiện |
| **F12** | **Session Fallback MongoDB** | Khi Redis offline, validate session qua refreshToken trong DB | ✅ Hoàn thiện |
| **F13** | **Sliding Expiration** | Gia hạn TTL session mỗi lần request hợp lệ (qua Lua script Redis) | ✅ Hoàn thiện |

### 🔜 Chưa triển khai (trong code có placeholder)

| # | Tính Năng | Ghi chú |
|---|-----------|---------|
| **F14** | **Quên mật khẩu** | Link "Quên mật khẩu" có href="#" (chưa có chức năng) |
| **F15** | **Đổi mật khẩu** | Link "Sửa mật khẩu" trong modal Edit Profile (chưa có chức năng) |
| **F16** | **Thi thử** | Menu "THI THỬ" trong Header (href="#") |
| **F17** | **Khóa học** | Menu "KHOÁ HỌC" trong Header (href="#") |
| **F18** | **Kích hoạt** | Menu "KÍCH HOẠT" trong Header (href="#") |
| **F19** | **Tin tức** | Menu "TIN TỨC" trong Header (href="#") |
| **F20** | **Phản hồi** | Nút "Phản Hồi" trong Profile (chưa có chức năng) |
| **F21** | **Upload Avatar** | Nút "Chỉnh sửa hình ảnh" (chưa có chức năng) |

---

## 3. API ENDPOINTS

| Method | Endpoint | Auth | Mô Tả |
|--------|----------|------|-------|
| `POST` | `/api/v1/users/register` | ❌ | Đăng ký tài khoản mới |
| `POST` | `/api/v1/users/login` | ❌ | Đăng nhập, trả về tokens |
| `GET` | `/api/v1/users/me` | ✅ JWT | Lấy thông tin user hiện tại |
| `POST` | `/api/v1/users/logout` | ✅ JWT | Đăng xuất, xóa session |
| `PATCH` | `/api/v1/users/update-profile` | ✅ JWT | Cập nhật thông tin profile |
| `GET` | `/` | ❌ | Health check |

---

## 4. USE CASE DIAGRAM

```mermaid
%%{init: {'theme': 'base', 'themeVariables': { 'primaryColor': '#f87815', 'primaryTextColor': '#fff', 'primaryBorderColor': '#f87815', 'lineColor': '#1e3a8a', 'secondaryColor': '#1e3a8a', 'tertiaryColor': '#fff'}}}%%
graph TB
    subgraph "VSTEP System"
        UC_Register["📝 Đăng ký tài khoản"]
        UC_Login["🔐 Đăng nhập"]
        UC_Logout["🚪 Đăng xuất"]
        UC_ViewProfile["👤 Xem thông tin cá nhân"]
        UC_EditProfile["✏️ Cập nhật profile"]
        UC_TakeExam["📋 Thi thử"]
        UC_ViewCourses["📚 Xem khóa học"]
        UC_ViewNews["📰 Xem tin tức"]
        UC_Feedback["💬 Gửi phản hồi"]
        UC_ChangePassword["🔑 Đổi mật khẩu"]
        UC_ForgotPassword["🔓 Quên mật khẩu"]
    end

    subgraph Actors
        Visitor["👥 Khách (Chưa đăng nhập)"]
        Student["👨‍🎓 Học viên (Đã đăng nhập)"]
        Admin["👨‍💼 Quản trị viên"]
    end

    Visitor --> UC_Register
    Visitor --> UC_Login
    Visitor --> UC_ForgotPassword
    Visitor --> UC_ViewCourses
    Visitor --> UC_ViewNews

    Student --> UC_Logout
    Student --> UC_ViewProfile
    Student --> UC_EditProfile
    Student --> UC_ChangePassword
    Student --> UC_TakeExam
    Student --> UC_Feedback
    Student --> UC_ViewCourses
    Student --> UC_ViewNews

    Admin --> UC_ViewProfile
    Admin --> UC_EditProfile

    style UC_Register fill:#4CAF50,stroke:#333,color:#fff
    style UC_Login fill:#4CAF50,stroke:#333,color:#fff
    style UC_Logout fill:#4CAF50,stroke:#333,color:#fff
    style UC_ViewProfile fill:#4CAF50,stroke:#333,color:#fff
    style UC_EditProfile fill:#4CAF50,stroke:#333,color:#fff
    style UC_TakeExam fill:#ff9800,stroke:#333,color:#fff
    style UC_ViewCourses fill:#ff9800,stroke:#333,color:#fff
    style UC_ViewNews fill:#ff9800,stroke:#333,color:#fff
    style UC_Feedback fill:#ff9800,stroke:#333,color:#fff
    style UC_ChangePassword fill:#ff9800,stroke:#333,color:#fff
    style UC_ForgotPassword fill:#ff9800,stroke:#333,color:#fff
```

> **Chú giải:** 🟢 Xanh = Đã triển khai | 🟠 Cam = Chưa triển khai

---

## 5. ĐẶC TẢ USE CASE

### UC-01: Đăng Ký Tài Khoản

| Thuộc Tính | Giá Trị |
|-------------|---------|
| **ID** | UC-01 |
| **Tên** | Đăng ký tài khoản |
| **Actor** | Khách (Visitor) |
| **Mô tả** | Người dùng chưa có tài khoản tạo tài khoản mới để truy cập hệ thống |
| **Tiền điều kiện** | Người dùng chưa đăng nhập |
| **Hậu điều kiện** | Tài khoản được tạo trong MongoDB, có thể đăng nhập |
| **Trigger** | Click nút "Đăng ký" trên Header |

**🔹 Basic Flow:**
1. Hệ thống hiển thị modal đăng ký với 2 phần: Thông tin tài khoản + Thông tin cá nhân
2. Người dùng nhập: username, password, confirmPassword, fullName, email, phoneNumber
3. Hệ thống validate client-side:
   - Tất cả các trường không được để trống
   - Số điện thoại chỉ chứa chữ số
   - Password và Confirm Password phải khớp
4. Hệ thống gửi `POST /api/v1/users/register`
5. Server kiểm tra trùng lặp username/email/phone
6. Server hash password bằng bcrypt (salt rounds = 10)
7. Server lưu user vào MongoDB, trả về thông tin user (không bao gồm password, refreshToken)
8. Hiển thị thông báo "Đăng ký thành công!", đóng modal

**🔹 Alternative Flows:**
- **A1:** Trường bắt buộc để trống → Hiển thị lỗi "Vui lòng nhập thông tin!" dưới ô input
- **A2:** Số điện thoại chứa ký tự không phải số → "Số điện thoại không tồn tại!"
- **A3:** Password xác nhận không khớp → "Mật khẩu xác nhận không khớp!"
- **A4:** Username/email/phone đã tồn tại → "User with this email, username or phone number already exists" (409)

---

### UC-02: Đăng Nhập

| Thuộc Tính | Giá Trị |
|-------------|---------|
| **ID** | UC-02 |
| **Tên** | Đăng nhập |
| **Actor** | Khách (Visitor) |
| **Mô tả** | Người dùng xác thực danh tính để truy cập các tính năng bảo vệ |
| **Tiền điều kiện** | Đã có tài khoản, chưa đăng nhập |
| **Hậu điều kiện** | Người dùng được cấp Access Token + Refresh Token (httpOnly cookie), session lưu trong Redis |
| **Trigger** | Click nút "Đăng nhập" trên Header hoặc "Luyện thi ngay" |

**🔹 Basic Flow:**
1. Hệ thống hiển thị modal đăng nhập
2. Người dùng nhập username + password
3. Client gửi `POST /api/v1/users/login`
4. Server tìm user theo username
5. Server verify password bằng bcrypt.compare()
6. Server tạo session mới qua Redis (Lua script `setSession`)
   - Nếu có session cũ → tự động kick (ghi `session:kicked:{oldSID}`)
7. Server tạo Access Token (JWT, expiry 1d) và Refresh Token (JWT, expiry 10d)
8. Server set httpOnly cookies và trả về user info
9. Client dispatch `loginSuccess` vào Redux store
10. Hiển thị thông báo thành công

**🔹 Alternative Flows:**
- **A1:** Username để trống → "Username is required" (400)
- **A2:** User không tồn tại → "User does not exist" (404)
- **A3:** Sai mật khẩu → "Invalid user credentials" (401)

---

### UC-03: Đăng Xuất

| Thuộc Tính | Giá Trị |
|-------------|---------|
| **ID** | UC-03 |
| **Tên** | Đăng xuất |
| **Actor** | Học viên (Student) |
| **Mô tả** | Kết thúc phiên làm việc, xóa session và token |
| **Tiền điều kiện** | Đã đăng nhập |
| **Hậu điều kiện** | Session bị xóa khỏi Redis, refreshToken bị xóa khỏi DB, cookie bị clear |

**🔹 Basic Flow:**
1. Người dùng click "Đăng xuất" trên Header
2. Client gửi `POST /api/v1/users/logout` (kèm JWT trong cookie)
3. Middleware `verifyJWT` xác thực token + session
4. Controller xóa refreshToken trong MongoDB (`$unset`)
5. Controller gọi `deleteSession()` → Lua script xóa key trong Redis
6. Server clear cookie `accessToken` và `refreshToken`
7. Client dispatch `logout` Redux action

---

### UC-04: Xem Thông Tin Cá Nhân

| Thuộc Tính | Giá Trị |
|-------------|---------|
| **ID** | UC-04 |
| **Tên** | Xem thông tin cá nhân |
| **Actor** | Học viên (Student) |
| **Mô tả** | Xem dashboard cá nhân với thông tin tài khoản, hoạt động, thời lượng online |
| **Tiền điều kiện** | Đã đăng nhập |
| **Trigger** | Click "Quản lý tài khoản" trên Header hoặc truy cập `/profile` |

**🔹 Basic Flow:**
1. Người dùng truy cập `/profile`
2. `ProtectedRoute` kiểm tra JWT (gọi `/api/v1/users/me`)
3. Nếu hợp lệ → render `ProfilePage`
4. `Profile` component dispatch `fetchProfile()` để lấy dữ liệu
5. Hiển thị: Avatar, tên, email, sidebar, hoạt động, thời lượng online, bài kiểm tra

---

### UC-05: Cập Nhật Profile

| Thuộc Tính | Giá Trị |
|-------------|---------|
| **ID** | UC-05 |
| **Tên** | Cập nhật thông tin cá nhân |
| **Actor** | Học viên (Student) |
| **Mô tả** | Cho phép sửa fullName, email, phoneNumber |
| **Tiền điều kiện** | Đã đăng nhập |
| **Trigger** | Click "Sửa Thông Tin" trong Profile sidebar |

**🔹 Basic Flow:**
1. Hiển thị modal Edit Profile với form: username (disabled), email, fullName, phoneNumber
2. Người dùng chỉnh sửa và click "Cập nhật"
3. Client gửi `PATCH /api/v1/users/update-profile`
4. Server validate JWT → cập nhật các trường được gửi lên
5. Server trả về user đã cập nhật
6. Redux cập nhật state, hiển thị toast "Cập nhật thành công!"

---

### UC-06: Single Session / Kick Session

| Thuộc Tính | Giá Trị |
|-------------|---------|
| **ID** | UC-06 |
| **Tên** | Quản lý phiên đăng nhập đơn nhất |
| **Actor** | Học viên (Student) |
| **Mô tả** | Mỗi user chỉ có 1 session hợp lệ. Đăng nhập thiết bị mới → kick thiết bị cũ |
| **Tiền điều kiện** | Đã đăng nhập trên thiết bị A |
| **Hậu điều kiện** | Thiết bị A bị kick, hiển thị thông báo |

**🔹 Basic Flow:**
1. User đăng nhập trên thiết bị B
2. Server gọi `createSession()` → Lua script `setSession`:
   - Lấy `oldSessionId` từ Redis key `user:{userId}:session`
   - Ghi `session:kicked:{oldSessionId} = 1` (TTL 60s)
   - Ghi đè session mới với TTL mới
3. Thiết bị A gửi request tiếp theo → `verifyJWT` middleware
4. `validateSession()` gọi Lua script `touchSession`:
   - Kiểm tra `session:kicked:{sid}` → return `'kicked'`
5. Server trả về 401: "Your session has been terminated. Please log in again."
6. Axios interceptor bắt 401 chứa "terminated" → dispatch `auth:kicked` event
7. Client hiển thị alert: "Tài khoản của bạn đã đăng nhập từ thiết bị khác..."

---

## 6. SEQUENCE DIAGRAMS

### 6.1 Đăng Nhập + Single Session

```mermaid
sequenceDiagram
    actor U as 👤 User
    participant C as 🖥️ React Client
    participant R as ⚙️ Express Server
    participant J as 🔐 JWT Middleware
    participant Redis as 📦 Redis
    participant Mongo as 🗄️ MongoDB

    U->>C: Nhập username + password
    C->>R: POST /api/v1/users/login {username, password}
    R->>Mongo: User.findOne({username})
    Mongo-->>R: User document (có password hash)
    R->>R: bcrypt.compare(password, hash)
    
    alt Password đúng
        R->>Redis: createSession(userId)
        Note over Redis: Lua: SETEX user:{id}:session<br/>+ kick session cũ nếu có
        Redis-->>R: newSessionId (UUID)
        
        R->>R: generateAccessToken(sessionId)<br/>generateRefreshToken(sessionId)
        R->>Mongo: User.findByIdAndUpdate(userId,<br/>{$set: {refreshToken: sessionId}})
        
        R-->>C: 200 OK + Set-Cookie: accessToken, refreshToken
        C->>C: dispatch(loginSuccess(user))
        C-->>U: ✅ Đăng nhập thành công
    else Password sai
        R-->>C: 401 Invalid user credentials
        C-->>U: ❌ Sai mật khẩu
    end
```

### 6.2 Middleware Xác Thực JWT + Sliding Expiration

```mermaid
sequenceDiagram
    actor U as 👤 User
    participant C as 🖥️ React Client
    participant MW as 🛡️ verifyJWT Middleware
    participant Redis as 📦 Redis
    participant Mongo as 🗄️ MongoDB
    participant CTL as 🎮 Controller

    U->>C: Truy cập /profile
    C->>MW: GET /api/v1/users/me (Cookie: accessToken)
    
    MW->>MW: jwt.verify(accessToken, SECRET)
    Note over MW: Decode: {_id, sessionId, ...}
    
    MW->>Redis: validateSession(userId, sessionId)
    Note over Redis: Lua touchSession:<br/>- Kiểm tra session:kicked:{sid}<br/>- Nếu valid → EXPIRE (gia hạn TTL)
    
    alt Redis: 'valid'
        Redis-->>MW: 'valid' ✅
        MW->>MW: Tạo accessToken mới (Sliding Expiration)
        MW-->>C: Set-Cookie: accessToken mới
        MW->>CTL: next()
        CTL-->>C: 200 OK + User data
        C-->>U: ✅ Hiển thị Profile
    else Redis: 'kicked'
        Redis-->>MW: 'kicked' 🚫
        MW-->>C: 401 "Your session has been terminated"
        C->>C: dispatch 'auth:kicked' event
        C-->>U: ⚠️ Alert: Bị kick khỏi thiết bị khác
    else Redis: 'invalid' → Fallback DB
        Redis-->>MW: 'invalid'
        MW->>Mongo: User.findById(userId).select('refreshToken')
        Mongo-->>MW: user.refreshToken
        
        alt DB session khớp
            MW->>Redis: setSession (lazy-restore)
            MW->>MW: Tạo accessToken mới
            MW-->>C: Set-Cookie + next()
            CTL-->>C: 200 OK
        else DB session không khớp
            MW-->>C: 401 "Session expired"
            C->>C: dispatch 'auth:logout' event
            C-->>U: 🔒 Vui lòng đăng nhập lại
        end
    end
```

### 6.3 Đăng Xuất

```mermaid
sequenceDiagram
    actor U as 👤 User
    participant C as 🖥️ React Client
    participant MW as 🛡️ verifyJWT
    participant CTL as 🎮 logoutUser Controller
    participant Redis as 📦 Redis
    participant Mongo as 🗄️ MongoDB

    U->>C: Click "Đăng xuất"
    C->>MW: POST /api/v1/users/logout (Cookie: accessToken)
    MW->>MW: jwt.verify + validateSession ✅
    MW->>CTL: next()
    
    CTL->>Mongo: User.findByIdAndUpdate(<br/>{$unset: {refreshToken: 1}})
    CTL->>Redis: deleteSession(userId, sessionId)
    Note over Redis: Lua: GET key, nếu khớp → DEL key
    
    CTL-->>C: 200 OK + clearCookie(accessToken)<br/>+ clearCookie(refreshToken)
    C->>C: dispatch(logout())
    C-->>U: ✅ Đã đăng xuất, về trang chủ
```

### 6.4 Đăng Ký

```mermaid
sequenceDiagram
    actor U as 👤 Visitor
    participant C as 🖥️ React Client
    participant R as ⚙️ Express Server
    participant Mongo as 🗄️ MongoDB

    U->>C: Click "Đăng ký" → Modal mở
    C-->>U: Form: username, password, confirmPassword,<br/>fullName, email, phoneNumber
    
    U->>C: Nhập thông tin + Submit
    C->>C: validateForm():<br/>- Check rỗng<br/>- Phone chỉ chứa số<br/>- Password == confirmPassword
    
    alt Validation OK
        C->>R: POST /api/v1/users/register
        R->>R: Check các trường bắt buộc
        R->>Mongo: User.findOne({$or: [{username},{email},{phoneNumber}]})
        
        alt Chưa tồn tại
            Mongo-->>R: null
            R->>R: userSchema.pre('save') → bcrypt.hash(password, 10)
            R->>Mongo: User.create({...})
            Mongo-->>R: User document
            R-->>C: 201 Created (không có password, refreshToken)
            C-->>U: ✅ "Đăng ký thành công!" → Đóng modal
        else Đã tồn tại
            Mongo-->>R: existedUser
            R-->>C: 409 "User with this email, username or phone already exists"
            C-->>U: ❌ Alert lỗi
        end
    else Validation lỗi
        C-->>U: ⚠️ Hiển thị lỗi dưới các ô input
    end
```

---

## 7. CLASS DIAGRAM (FRONTEND)

### 7.1 Redux Store Structure

```mermaid
classDiagram
    class Store {
        +auth: AuthState
        +profile: ProfileState
    }

    class AuthState {
        +isLoggedIn: boolean
        +userInfo: object | null
        +status: "idle" | "loading" | "succeeded" | "failed"
        +error: string | null
        +activeModal: "login" | "register" | null
    }

    class ProfileState {
        +data: UserProfile | null
        +status: "idle" | "loading" | "succeeded" | "failed"
        +error: string | null
    }

    class UserProfile {
        +_id: string
        +username: string
        +fullName: string
        +email: string
        +phoneNumber: string
        +avatar?: string
        +createdAt?: string
        +updatedAt?: string
        +bio?: string
    }

    class AuthSlice {
        +fetchCurrentUser() thunk
        +logoutUserThunk() thunk
        +loginSuccess() action
        +logout() action
        +setActiveModal() action
    }

    class ProfileSlice {
        +fetchProfile() thunk
        +updateProfile() thunk
        +updateProfileLocal() action
        +resetProfileStatus() action
    }

    class ApiService {
        +registerApi(data) Promise
        +loginApi(data) Promise
        +getCurrentUserApi() Promise
        +logoutApi() Promise
        +fetchProfileApi() Promise
        +updateProfileApi(data) Promise
    }

    class AxiosInstance {
        +baseURL: "http://localhost:8000/api/v1"
        +withCredentials: true
        +interceptors.response: 401 handler
    }

    Store --> AuthState
    Store --> ProfileState
    AuthSlice --> AuthState
    ProfileSlice --> ProfileState
    ProfileSlice --> UserProfile
    AuthSlice --> ApiService
    ProfileSlice --> ApiService
    ApiService --> AxiosInstance
```

### 7.2 Component Tree

```mermaid
classDiagram
    class App {
        +BrowserRouter
        +AppContent
    }

    class AppContent {
        +Header
        +AppRoutes
        +LoginForm (modal)
        +RegisterForm (modal)
    }

    class Header {
        +isLoggedIn
        +userInfo
        +handleLogout()
    }

    class AppRoutes {
        +Public: "/", "/login"
        +Protected: "/profile"
        +Fallback: "*"
    }

    class ProtectedRoute {
        +isLoggedIn
        +status
        +Outlet / Navigate
    }

    class LoginForm {
        +formData: username, password
        +handleSubmit()
    }

    class RegisterForm {
        +formData: 6 fields
        +errors: Record
        +validateForm()
    }

    class HomePage {
        +CTA "Luyện thi ngay"
    }

    class ProfilePage {
        +Profile component
    }

    class Profile {
        +showModal
        +EditProfileModal
        +Sidebar
        +Dashboard sections
    }

    class EditProfileModal {
        +form: fullName, email, phoneNumber
        +handleSave()
    }

    App --> AppContent
    AppContent --> Header
    AppContent --> AppRoutes
    AppContent --> LoginForm
    AppContent --> RegisterForm
    AppRoutes --> ProtectedRoute
    AppRoutes --> HomePage
    AppRoutes --> ProfilePage
    ProfilePage --> Profile
    Profile --> EditProfileModal
```

---

## 8. ENTITY RELATIONSHIP DIAGRAM (ERD)

### 8.1 Database Schema

```mermaid
erDiagram
    USER {
        ObjectId _id PK "Auto-generated by MongoDB"
        string username UK "Unique, lowercase, indexed"
        string email UK "Unique, lowercase"
        string fullName "Indexed"
        string phoneNumber UK "Unique"
        string password "Hashed with bcrypt (salt=10)"
        string avatar "URL (optional)"
        string bio "Optional"
        string refreshToken "Current sessionId"
        datetime createdAt "Auto (timestamps)"
        datetime updatedAt "Auto (timestamps)"
    }

    SESSION_REDIS {
        string key PK "user:{userId}:session"
        string sessionId "UUID v4"
        number ttl "TTL seconds (default 864000)"
    }

    KICKED_SESSION_REDIS {
        string key PK "session:kicked:{sessionId}"
        string value "1"
        number ttl "60 seconds"
    }

    USER ||--|| SESSION_REDIS : "has one active"
    USER ||--o{ KICKED_SESSION_REDIS : "may have kicked"
```

### 8.2 Backend Class Diagram

```mermaid
classDiagram
    class User {
        +_id: ObjectId
        +username: string
        +email: string
        +fullName: string
        +phoneNumber: string
        +password: string
        +avatar?: string
        +bio?: string
        +refreshToken?: string
        +createdAt: Date
        +updatedAt: Date
        +isPasswordCorrect(password) Promise~boolean~
        +generateAccessToken(sessionId) string
        +generateRefreshToken(sessionId) string
        +pre('save') hash password
    }

    class ApiError {
        +statusCode: number
        +data: any
        +success: boolean
        +errors: any[]
        +message: string
        +constructor(statusCode, message, errors, stack)
    }

    class ApiResponse {
        +statusCode: number
        +data: any
        +message: string
        +success: boolean
        +constructor(statusCode, data, message)
    }

    class asyncHandler {
        +requestHandler: Function
        +returns: (req, res, next) => void
    }

    class UserController {
        +registerUser(req, res)
        +loginUser(req, res)
        +getCurrentUser(req, res)
        +logoutUser(req, res)
        +updateUserProfile(req, res)
    }

    class AuthMiddleware {
        +verifyJWT(req, res, next)
    }

    class RedisSessionService {
        +createSession(userId) Promise~string~
        +validateSession(userId, sessionId) Promise~valid|kicked|invalid~
        +deleteSession(userId, sessionId) Promise~boolean~
    }

    class RedisClient {
        +setSession(userId, sessionId, ttl)
        +touchSession(userId, sessionId, ttl)
        +deleteSession(userId, sessionId)
        +isReady: boolean
    }

    class DB {
        +connectDB() Promise~void~
    }

    UserController --> User : uses
    UserController --> ApiError : throws
    UserController --> ApiResponse : returns
    UserController --> asyncHandler : wrapped
    UserController --> RedisSessionService : session management
    AuthMiddleware --> RedisSessionService : validateSession
    AuthMiddleware --> User : findById
    RedisSessionService --> RedisClient : Lua scripts
    DB --> MongoDB : mongoose.connect
```

---

## 9. CẤU TRÚC THƯ MỤC

```
d:\myproject1\
├── package.json                     # Root (chỉ có devDependencies)
├── client/                          # 🖥️ Frontend React + Vite
│   ├── package.json
│   ├── index.html
│   ├── vite.config.ts
│   ├── tsconfig.json
│   ├── tsconfig.app.json
│   ├── tsconfig.node.json
│   ├── eslint.config.js
│   ├── public/
│   └── src/
│       ├── App.tsx                  # App chính, routing, modal auth
│       ├── App.css
│       ├── index.css
│       ├── main.tsx                 # Entry point
│       ├── api/
│       │   ├── axious.ts            # Axios instance + interceptor 401
│       │   ├── authService.ts       # API auth (login, register, logout, me)
│       │   └── profileApi.ts        # API profile (fetch, update)
│       ├── assets/
│       ├── components/
│       │   ├── layout/
│       │   │   └── Header.tsx       # Navigation bar
│       │   └── ui/
│       │       └── CustomInput.tsx  # Input tái sử dụng
│       ├── feature/
│       │   ├── auth/
│       │   │   ├── LoginForm.tsx    # Modal đăng nhập
│       │   │   └── RegisterForm.tsx # Modal đăng ký
│       │   └── profile/
│       │       └── components/
│       │           └── Profile.tsx  # Dashboard cá nhân + Edit modal
│       ├── page/
│       │   ├── HomePage.tsx         # Landing page
│       │   ├── Loginpage.tsx        # (legacy page)
│       │   └── ProfilePage.tsx      # Trang profile
│       ├── routes/
│       │   ├── index.tsx            # Route definitions
│       │   └── ProtectedRoute.tsx   # Auth guard
│       ├── store/
│       │   ├── index.ts             # Redux store config
│       │   ├── hook.ts              # useAppDispatch, useAppSelector
│       │   └── slices/
│       │       ├── authSlice.ts     # Auth state + thunks
│       │       └── profileSlice.ts  # Profile state + thunks
│       └── types/
│           ├── api.ts               # IApiResponse, IApiError
│           └── profile.ts           # UserProfile, ProfileState
│
└── server/                          # ⚙️ Backend Express + TypeScript
    ├── package.json
    ├── tsconfig.json
    └── src/
        ├── app.ts                   # Express app setup, middlewares, routes
        ├── controllers/
        │   └── user.controllers.ts  # Business logic: register, login, logout, profile
        ├── db/
        │   └── index.ts             # MongoDB connection (mongoose)
        ├── middleware/
        │   └── auth.middleware.ts    # JWT verification + session validation
        ├── models/
        │   ├── user.model.ts        # User Schema (Mongoose) + methods
        │   └── profile.model.ts     # (empty - chưa triển khai)
        ├── routes/
        │   └── user.route.ts        # API route definitions
        ├── services/
        │   ├── queries/
        │   └── redis/
        │       ├── client.ts        # Redis client + Lua scripts (setSession, touchSession, deleteSession)
        │       ├── create-indexes.ts # (placeholder)
        │       ├── index.ts         # Re-export
        │       ├── lock.ts          # (placeholder - distributed lock)
        │       └── session.ts       # Session service (create, validate, delete)
        └── utils/
            ├── ApiError.ts          # Custom error class
            ├── ApiResponse.ts       # Custom response class
            ├── asyncHandler.ts      # Async error wrapper
            ├── constants.ts         # DB_NAME = "vstep"
            └── keys.ts              # (empty)
```

---

## 10. KIẾN TRÚC TỔNG QUAN

```mermaid
graph TB
    subgraph "Client (Vite + React 19)"
        Browser["🌐 Browser"]
        ReactApp["⚛️ React SPA"]
        ReduxStore["🏪 Redux Store"]
        Router["🧭 React Router"]
    end

    subgraph "Server (Express 5 + TypeScript)"
        ExpressApp["🚂 Express App"]
        AuthMW["🛡️ Auth Middleware<br/>(verifyJWT)"]
        UserCtrl["🎮 User Controller"]
        RedisSvc["📦 Redis Service<br/>(Lua Scripts)"]
    end

    subgraph "Data Layer"
        MongoDB["🗄️ MongoDB<br/>Database: vstep<br/>Collection: users"]
        Redis["⚡ Redis<br/>Session Store<br/>+ Kick Tracking"]
    end

    Browser -->|"HTTP (port 5173/5174)"| ReactApp
    ReactApp --> ReduxStore
    ReactApp --> Router
    ReactApp -->|"Axios (port 8000)"| ExpressApp

    ExpressApp -->|"CORS + Cookie-Parser"| AuthMW
    AuthMW -->|"JWT Verify"| UserCtrl
    AuthMW -->|"Session Validation"| RedisSvc
    UserCtrl --> MongoDB
    UserCtrl --> RedisSvc
    RedisSvc -->|"Lua Scripts"| Redis
    RedisSvc -.->|"Fallback"| MongoDB

    style Browser fill:#f87815,color:#fff
    style ReactApp fill:#61dafb,color:#000
    style ReduxStore fill:#764abc,color:#fff
    style ExpressApp fill:#68a063,color:#fff
    style MongoDB fill:#4db33d,color:#fff
    style Redis fill:#dc382d,color:#fff
```

### 🔐 Authentication Flow Tổng Quan

```
┌─────────────────────────────────────────────────────────────┐
│                     AUTHENTICATION FLOW                      │
├──────────┬──────────┬──────────┬──────────┬─────────────────┤
│  LOGIN   │  VERIFY  │ SLIDING  │  LOGOUT  │  SINGLE SESSION │
│          │   JWT    │   TTL    │          │     (KICK)      │
├──────────┼──────────┼──────────┼──────────┼─────────────────┤
│ 1. User  │1. Cookie │1. Lua    │1. Clear  │1. New login →   │
│    +pass │   access │   EXPIRE │   cookie │   setSession()   │
│          │   Token  │   on     │2. Unset  │2. Lua detects   │
│ 2. Hash  │2. JWT   │   every  │   refTok │   old SID        │
│    verify│   verify │   request│   in DB  │3. Write          │
│          │3. Redis │2. New    │3. Lua    │   kicked:{SID}   │
│ 3. Redis │   touch  │   access │   DEL    │4. Old device     │
│    SET   │   Session│   Token  │   session│   gets 401       │
│    session│4. Fall- │   issued │   key    │   + alert        │
│ 4. JWT   │   back   │3. Cookie │          │                  │
│    Sign  │   MongoDB│   updated│          │                  │
│ 5. http  │          │          │          │                  │
│    Only  │          │          │          │                  │
│    Cookie│          │          │          │                  │
└──────────┴──────────┴──────────┴──────────┴─────────────────┘
```

### 🛡️ Session Validation (2 Tầng)

```
                    ┌──────────────────┐
                    │  verifyJWT()      │
                    │  Middleware        │
                    └────────┬─────────┘
                             │
                    ┌────────▼─────────┐
                    │  TẦNG 1: REDIS    │
                    │  touchSession()   │
                    │  (Lua script)     │
                    └──┬─────┬─────┬───┘
                       │     │     │
                 ┌─────┘     │     └─────┐
                 ▼           ▼           ▼
              'valid'   'kicked'    'invalid'
                 │           │           │
                 │     ┌─────┘     ┌─────┘
                 │     ▼           ▼
                 │  RETURN     ┌──────────────┐
                 │  401        │ TẦNG 2: MongoDB│
                 │  KICKED     │ Fallback       │
                 │             └──┬─────────┬──┘
                 │                │         │
                 │           ┌────┘         └────┐
                 │           ▼                   ▼
                 │     DB SID khớp         DB SID không khớp
                 │           │                   │
                 │     ┌─────┘              RETURN 401
                 │     ▼                   EXPIRED
                 │  Lazy-restore
                 │  Redis session
                 │     │
                 └──┬──┘
                    ▼
                 RETURN OK
                 + New Access Token
                 (Sliding Expiration)
```

---

> 📝 **Ghi chú:** Báo cáo này được tạo tự động từ phân tích mã nguồn. Các biểu đồ Mermaid có thể render trực tiếp trên GitHub, VS Code (với extension Markdown Preview Mermaid), hoặc các công cụ hỗ trợ Mermaid khác.

---

*📅 Generated: 2026-06-18 | 🛠️ Tool: AI Code Analysis*
