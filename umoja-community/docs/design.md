# Umoja Community — System Design

## 1. User Stories
1. **As a visitor**, I want to browse a list of available communities so that I can find groups matching my interests or neighborhood.
2. **As a visitor**, I want to search communities by name so that I can quickly locate a specific group.
3. **As a user**, I want to view the details of a single community by its ID so that I can learn about its purpose before joining.
4. **As an authenticated user**, I want to create a new community so that I can organize members around a shared goal.
5. **As a community Admin**, I want to approve or remove members and manage community posts so that the space stays safe and relevant.
6. **As a community Member**, I want to join a community, create posts, and comment on discussions so that I can engage with other members.

## 2. Roles
### Platform-Level Roles
* **Platform Admin:** Full system access; can moderate any community, manage users, and resolve platform-wide reports.
* **Standard User:** Can browse communities, create new communities, and participate in groups they join.

### Community-Level Roles
* **Community Admin:** Creator or appointed leader of a specific community; can edit community details, assign moderators, and remove members or posts within that community.
* **Community Member:** Approved participant in a community; can view member-only content, create posts, and comment on discussions.

## 3. Entities
1. **User**
   * `id` (string / UUID)
   * `name` (string)
   * `email` (string, unique)
   * `platformRole` (`'PLATFORM_ADMIN' | 'USER'`)
   * `createdAt` (Date)
2. **Community**
   * `id` (string / UUID)
   * `name` (string)
   * `description` (string)
   * `type` (`'PUBLIC' | 'PRIVATE' | 'NEIGHBORHOOD' | 'INTEREST'`)
   * `createdAt` (Date)
3. **Membership**
   * `id` (string / UUID)
   * `userId` (string, foreign key -> User)
   * `communityId` (string, foreign key -> Community)
   * `role` (`'ADMIN' | 'MEMBER'`)
   * `joinedAt` (Date)
4. **Post**
   * `id` (string / UUID)
   * `communityId` (string, foreign key -> Community)
   * `authorId` (string, foreign key -> User)
   * `title` (string)
   * `content` (string)
   * `createdAt` (Date)
5. **Comment**
   * `id` (string / UUID)
   * `postId` (string, foreign key -> Post)
   * `authorId` (string, foreign key -> User)
   * `body` (string)
   * `createdAt` (Date)

## 4. API Endpoints

| Method | Endpoint | Description | Query / Body | Success Status | Error Status |
|---|---|---|---|---|---|
| `GET` | `/api/communities` | Retrieve all communities (with optional name search) | Query: `?search=<name>` | `200 OK` | — |
| `GET` | `/api/communities/:id` | Retrieve a single community by ID | Param: `id` | `200 OK` | `404 Not Found` |
| `POST` | `/api/communities` | Create a new community | Body: `{ name, description, type }` | `201 Created` | `400 Bad Request` |
