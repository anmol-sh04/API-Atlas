export const apis = [
  {
    "service": "Authentication",
    "method": "GET",
    "path": "/api/auth/csrf",
    "controller": "AuthController",
    "auth": "Public",
    "summary": "Initialize CSRF protection",
    "area": "Login / Signup / Account",
    "component": "Authentication screens and shared session handling",
    "file": "frontend/src/components/auth/ and frontend/src/api/auth.js",
    "response": {
      "statusCode": 204,
      "contentType": null,
      "schema": "No response body",
      "body": null,
      "note": "The controller returns 204 No Content. Authentication cookies may be cleared in response headers."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/auth/AuthController.java"
  },
  {
    "service": "Authentication",
    "method": "POST",
    "path": "/api/auth/register",
    "controller": "AuthController",
    "auth": "Public",
    "summary": "Register a learner account",
    "area": "Login / Signup / Account",
    "component": "Authentication screens and shared session handling",
    "file": "frontend/src/components/auth/ and frontend/src/api/auth.js",
    "response": {
      "statusCode": 201,
      "contentType": "application/json",
      "schema": "RegisterResponse",
      "body": {
        "id": "<uuid>",
        "email": "<string>",
        "fullName": "<string>",
        "username": "<string>",
        "role": "USER",
        "emailVerified": false,
        "verificationRequired": true,
        "message": "<string>"
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/auth/AuthController.java"
  },
  {
    "service": "Authentication",
    "method": "POST",
    "path": "/api/auth/mentor/register",
    "controller": "AuthController",
    "auth": "Public",
    "summary": "Register a mentor account",
    "area": "Login / Signup / Account",
    "component": "Authentication screens and shared session handling",
    "file": "frontend/src/components/auth/ and frontend/src/api/auth.js",
    "response": {
      "statusCode": 201,
      "contentType": "application/json",
      "schema": "RegisterResponse",
      "body": {
        "id": "<uuid>",
        "email": "<string>",
        "fullName": "<string>",
        "username": "<string>",
        "role": "USER",
        "emailVerified": false,
        "verificationRequired": true,
        "message": "<string>"
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/auth/AuthController.java"
  },
  {
    "service": "Authentication",
    "method": "POST",
    "path": "/api/auth/verify-email",
    "controller": "AuthController",
    "auth": "Public",
    "summary": "Verify a user's email address",
    "area": "Login / Signup / Account",
    "component": "Authentication screens and shared session handling",
    "file": "frontend/src/components/auth/ and frontend/src/api/auth.js",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "UserResponse",
      "body": {
        "id": "<uuid>",
        "email": "<string>",
        "fullName": "<string>",
        "username": "<string>",
        "role": "USER",
        "activeRole": "USER",
        "roles": [
          "USER"
        ]
      },
      "note": "The access and refresh tokens are sent as HttpOnly Set-Cookie headers; they are not included in the JSON body."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/auth/AuthController.java"
  },
  {
    "service": "Authentication",
    "method": "POST",
    "path": "/api/auth/resend-verification",
    "controller": "AuthController",
    "auth": "Public",
    "summary": "Resend an email verification code",
    "area": "Login / Signup / Account",
    "component": "Authentication screens and shared session handling",
    "file": "frontend/src/components/auth/ and frontend/src/api/auth.js",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "Map<String,String>",
      "body": {
        "message": "<string>"
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/auth/AuthController.java"
  },
  {
    "service": "Authentication",
    "method": "POST",
    "path": "/api/auth/password/forgot",
    "controller": "AuthController",
    "auth": "Public",
    "summary": "Request a password reset",
    "area": "Login / Signup / Account",
    "component": "Authentication screens and shared session handling",
    "file": "frontend/src/components/auth/ and frontend/src/api/auth.js",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "Map<String,String>",
      "body": {
        "message": "<string>"
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/auth/AuthController.java"
  },
  {
    "service": "Authentication",
    "method": "POST",
    "path": "/api/auth/password/reset",
    "controller": "AuthController",
    "auth": "Public",
    "summary": "Reset password using a reset token",
    "area": "Login / Signup / Account",
    "component": "Authentication screens and shared session handling",
    "file": "frontend/src/components/auth/ and frontend/src/api/auth.js",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "Map<String,String>",
      "body": {
        "message": "<string>"
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/auth/AuthController.java"
  },
  {
    "service": "Authentication",
    "method": "POST",
    "path": "/api/auth/password/change",
    "controller": "AuthController",
    "auth": "Required",
    "summary": "Change the authenticated user's password",
    "area": "Login / Signup / Account",
    "component": "Authentication screens and shared session handling",
    "file": "frontend/src/components/auth/ and frontend/src/api/auth.js",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "Map<String,String>",
      "body": {
        "message": "<string>"
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/auth/AuthController.java"
  },
  {
    "service": "Authentication",
    "method": "POST",
    "path": "/api/auth/login",
    "controller": "AuthController",
    "auth": "Public",
    "summary": "Authenticate a learner and establish a session",
    "area": "Login / Signup / Account",
    "component": "Authentication screens and shared session handling",
    "file": "frontend/src/components/auth/ and frontend/src/api/auth.js",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "UserResponse",
      "body": {
        "id": "<uuid>",
        "email": "<string>",
        "fullName": "<string>",
        "username": "<string>",
        "role": "USER",
        "activeRole": "USER",
        "roles": [
          "USER"
        ]
      },
      "note": "The access and refresh tokens are sent as HttpOnly Set-Cookie headers; they are not included in the JSON body."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/auth/AuthController.java"
  },
  {
    "service": "Authentication",
    "method": "POST",
    "path": "/api/auth/mentor/login",
    "controller": "AuthController",
    "auth": "Public",
    "summary": "Authenticate a mentor account",
    "area": "Login / Signup / Account",
    "component": "Authentication screens and shared session handling",
    "file": "frontend/src/components/auth/ and frontend/src/api/auth.js",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "UserResponse",
      "body": {
        "id": "<uuid>",
        "email": "<string>",
        "fullName": "<string>",
        "username": "<string>",
        "role": "USER",
        "activeRole": "USER",
        "roles": [
          "USER"
        ]
      },
      "note": "The access and refresh tokens are sent as HttpOnly Set-Cookie headers; they are not included in the JSON body."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/auth/AuthController.java"
  },
  {
    "service": "Authentication",
    "method": "POST",
    "path": "/api/auth/oauth2/exchange",
    "controller": "AuthController",
    "auth": "Public",
    "summary": "Exchange a GitHub OAuth code for an application session",
    "area": "Login / Signup / Account",
    "component": "Authentication screens and shared session handling",
    "file": "frontend/src/components/auth/ and frontend/src/api/auth.js",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "UserResponse",
      "body": {
        "id": "<uuid>",
        "email": "<string>",
        "fullName": "<string>",
        "username": "<string>",
        "role": "USER",
        "activeRole": "USER",
        "roles": [
          "USER"
        ]
      },
      "note": "The access and refresh tokens are sent as HttpOnly Set-Cookie headers; they are not included in the JSON body."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/auth/AuthController.java"
  },
  {
    "service": "Authentication",
    "method": "POST",
    "path": "/api/auth/refresh",
    "controller": "AuthController",
    "auth": "Required",
    "summary": "Refresh the access session using the refresh cookie",
    "area": "Login / Signup / Account",
    "component": "Authentication screens and shared session handling",
    "file": "frontend/src/components/auth/ and frontend/src/api/auth.js",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "UserResponse",
      "body": {
        "id": "<uuid>",
        "email": "<string>",
        "fullName": "<string>",
        "username": "<string>",
        "role": "USER",
        "activeRole": "USER",
        "roles": [
          "USER"
        ]
      },
      "note": "The access and refresh tokens are sent as HttpOnly Set-Cookie headers; they are not included in the JSON body."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/auth/AuthController.java"
  },
  {
    "service": "Authentication",
    "method": "POST",
    "path": "/api/auth/logout",
    "controller": "AuthController",
    "auth": "Required",
    "summary": "Revoke the current session",
    "area": "Login / Signup / Account",
    "component": "Authentication screens and shared session handling",
    "file": "frontend/src/components/auth/ and frontend/src/api/auth.js",
    "response": {
      "statusCode": 204,
      "contentType": null,
      "schema": "No response body",
      "body": null,
      "note": "The controller returns 204 No Content. Authentication cookies may be cleared in response headers."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/auth/AuthController.java"
  },
  {
    "service": "Authentication",
    "method": "POST",
    "path": "/api/auth/logout-all",
    "controller": "AuthController",
    "auth": "Required",
    "summary": "Revoke all active sessions",
    "area": "Login / Signup / Account",
    "component": "Authentication screens and shared session handling",
    "file": "frontend/src/components/auth/ and frontend/src/api/auth.js",
    "response": {
      "statusCode": 204,
      "contentType": null,
      "schema": "No response body",
      "body": null,
      "note": "The controller returns 204 No Content. Authentication cookies may be cleared in response headers."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/auth/AuthController.java"
  },
  {
    "service": "Authentication",
    "method": "GET",
    "path": "/api/auth/sessions",
    "controller": "AuthController",
    "auth": "Required",
    "summary": "List active sessions",
    "area": "Login / Signup / Account",
    "component": "Authentication screens and shared session handling",
    "file": "frontend/src/components/auth/ and frontend/src/api/auth.js",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "List<SessionResponse>",
      "body": [
        {
          "id": "<uuid>",
          "userAgent": "<string>",
          "ipAddress": "<string>",
          "createdAt": "<ISO-8601 timestamp>",
          "lastAccessedAt": "<ISO-8601 timestamp>",
          "expiresAt": "<ISO-8601 timestamp>",
          "current": true
        }
      ],
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/auth/AuthController.java"
  },
  {
    "service": "Authentication",
    "method": "DELETE",
    "path": "/api/auth/sessions/{sessionId}",
    "controller": "AuthController",
    "auth": "Required",
    "summary": "Revoke one active session",
    "area": "Login / Signup / Account",
    "component": "Authentication screens and shared session handling",
    "file": "frontend/src/components/auth/ and frontend/src/api/auth.js",
    "response": {
      "statusCode": 204,
      "contentType": null,
      "schema": "No response body",
      "body": null,
      "note": "The controller returns 204 No Content. Authentication cookies may be cleared in response headers."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/auth/AuthController.java"
  },
  {
    "service": "Authentication",
    "method": "GET",
    "path": "/api/auth/me",
    "controller": "AuthController",
    "auth": "Required",
    "summary": "Get the current authenticated user",
    "area": "Login / Signup / Account",
    "component": "Authentication screens and shared session handling",
    "file": "frontend/src/components/auth/ and frontend/src/api/auth.js",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "UserResponse",
      "body": {
        "id": "<uuid>",
        "email": "<string>",
        "fullName": "<string>",
        "username": "<string>",
        "role": "USER",
        "activeRole": "USER",
        "roles": [
          "USER"
        ]
      },
      "note": "The access and refresh tokens are sent as HttpOnly Set-Cookie headers; they are not included in the JSON body."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/auth/AuthController.java"
  },
  {
    "service": "Roadmap DAG",
    "method": "GET",
    "path": "/api/roadmaps/skills/{skillId}",
    "controller": "RoadmapController",
    "auth": "Required",
    "summary": "Get the roadmap graph for a skill",
    "area": "Roadmap / Skill Graph",
    "component": "Roadmap graph and node detail",
    "file": "frontend/src/components/roadmap/",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "RoadmapResponseDTO",
      "body": {
        "roadmapId": "<uuid>",
        "skillId": "<uuid>",
        "skillName": "<string>",
        "skillSlug": "<string>",
        "title": "<string>",
        "description": "<string>",
        "version": 1,
        "nodes": [
          {
            "id": "<uuid>",
            "parentNodeId": null,
            "title": "<string>",
            "description": "<string>",
            "slug": "<string>",
            "sequenceOrder": 1,
            "prerequisites": [],
            "resources": []
          }
        ]
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/dag/RoadmapController.java"
  },
  {
    "service": "Roadmap DAG",
    "method": "GET",
    "path": "/api/roadmaps/nodes/{nodeId}",
    "controller": "RoadmapController",
    "auth": "Required",
    "summary": "Get details for a roadmap node",
    "area": "Roadmap / Skill Graph",
    "component": "Roadmap graph and node detail",
    "file": "frontend/src/components/roadmap/",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "RoadmapNodeResponseDTO",
      "body": {
        "id": "<uuid>",
        "parentNodeId": "<uuid>",
        "title": "<string>",
        "description": "<string>",
        "slug": "<string>",
        "sequenceOrder": 0,
        "prerequisites": [],
        "resources": []
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/dag/RoadmapController.java"
  },
  {
    "service": "Skill Graph",
    "method": "GET",
    "path": "/api/tracks/{trackId}/graph",
    "controller": "SkillGraphController",
    "auth": "Required",
    "summary": "Get the static skill graph for a track",
    "area": "Dashboard / Skill Graph",
    "component": "Skill graph and learner progress visualization",
    "file": "frontend/src/components/skillgraph/",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "SkillGraphResponseDTO",
      "body": {
        "trackId": "<uuid>",
        "nodes": [
          {
            "id": "<uuid>",
            "name": "<string>",
            "slug": "<string>",
            "difficultyLevel": "<string>",
            "sortOrder": 0,
            "categoryName": "<string>",
            "status": "<string>",
            "masteryScore": 0,
            "roadmapCategoryId": 1,
            "roadmapStepId": 1
          }
        ],
        "edges": [
          {
            "prerequisiteSkillId": "<uuid>",
            "dependentSkillId": "<uuid>"
          }
        ]
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/dag/SkillGraphController.java"
  },
  {
    "service": "Skill Graph",
    "method": "GET",
    "path": "/api/progress/tracks/{trackId}/graph",
    "controller": "SkillGraphController",
    "auth": "Required",
    "summary": "Get the learner progress graph for a track",
    "area": "Dashboard / Skill Graph",
    "component": "Skill graph and learner progress visualization",
    "file": "frontend/src/components/skillgraph/",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "SkillGraphResponseDTO",
      "body": {
        "trackId": "<uuid>",
        "nodes": [
          {
            "id": "<uuid>",
            "name": "<string>",
            "slug": "<string>",
            "difficultyLevel": "<string>",
            "sortOrder": 0,
            "categoryName": "<string>",
            "status": "<string>",
            "masteryScore": 0,
            "roadmapCategoryId": 1,
            "roadmapStepId": 1
          }
        ],
        "edges": [
          {
            "prerequisiteSkillId": "<uuid>",
            "dependentSkillId": "<uuid>"
          }
        ]
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/dag/SkillGraphController.java"
  },
  {
    "service": "Roadmap",
    "method": "GET",
    "path": "/api/roadmap",
    "controller": "RoadmapPageController",
    "auth": "Required",
    "summary": "Get the roadmap structure for a selected track",
    "area": "Roadmap / Coding Workspace",
    "component": "Roadmap page, progress, resources and coding questions",
    "file": "frontend/src/components/roadmap/ and frontend/src/components/coding/",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "RoadmapStructureResponseDTO",
      "body": {
        "categories": [
          {
            "id": 1,
            "title": "<string>",
            "steps": [
              {
                "id": 1,
                "title": "<string>",
                "skillId": "<uuid>",
                "skillSlug": "<string>",
                "topics": [
                  {
                    "id": "<string>",
                    "name": "<string>",
                    "points": [
                      "<string>"
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/roadmap/RoadmapPageController.java"
  },
  {
    "service": "Roadmap",
    "method": "GET",
    "path": "/api/roadmap/tracks/{trackId}",
    "controller": "RoadmapPageController",
    "auth": "Required",
    "summary": "Get a dynamic mentor-track roadmap",
    "area": "Roadmap / Coding Workspace",
    "component": "Roadmap page, progress, resources and coding questions",
    "file": "frontend/src/components/roadmap/ and frontend/src/components/coding/",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "MentorRoadmapResponseDTO",
      "body": {
        "trackId": "<uuid>",
        "trackName": "<string>",
        "trackSlug": "<string>",
        "description": "<string>",
        "mentorId": "<uuid>",
        "status": "<string>",
        "categories": [
          {
            "categoryId": "<uuid>",
            "categoryName": "<string>",
            "categorySlug": "<string>",
            "sortOrder": 1,
            "skills": [
              {
                "skillId": "<uuid>",
                "name": "<string>",
                "slug": "<string>",
                "description": "<string>",
                "difficultyLevel": "<string>",
                "sortOrder": 1,
                "prerequisites": [
                  {
                    "skillId": "<uuid>",
                    "name": "<string>",
                    "slug": "<string>"
                  }
                ],
                "resources": [
                  {
                    "title": "<string>",
                    "url": "<string>"
                  }
                ],
                "status": "<string>",
                "masteryScore": 0
              }
            ]
          }
        ]
      },
      "note": "Nested fields follow MentorRoadmapCategoryDTO, MentorRoadmapSkillDTO, MentorRoadmapPrerequisiteDTO and TopicResourceResponseDTO."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/roadmap/RoadmapPageController.java"
  },
  {
    "service": "Roadmap",
    "method": "GET",
    "path": "/api/roadmap/progress",
    "controller": "RoadmapPageController",
    "auth": "Required",
    "summary": "Get learner progress for a track",
    "area": "Roadmap / Coding Workspace",
    "component": "Roadmap page, progress, resources and coding questions",
    "file": "frontend/src/components/roadmap/ and frontend/src/components/coding/",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "UserProgressResponseDTO",
      "body": {
        "completed": [
          "<string>"
        ],
        "skillStatuses": {
          "<uuid>": "<string>"
        }
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/roadmap/RoadmapPageController.java"
  },
  {
    "service": "Roadmap",
    "method": "PUT",
    "path": "/api/roadmap/progress/{topicKey}",
    "controller": "RoadmapPageController",
    "auth": "Required",
    "summary": "Update completion status for a roadmap topic",
    "area": "Roadmap / Coding Workspace",
    "component": "Roadmap page, progress, resources and coding questions",
    "file": "frontend/src/components/roadmap/ and frontend/src/components/coding/",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "UserProgressResponseDTO",
      "body": {
        "completed": [
          "<string>"
        ],
        "skillStatuses": {
          "<uuid>": "<string>"
        }
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/roadmap/RoadmapPageController.java"
  },
  {
    "service": "Roadmap",
    "method": "GET",
    "path": "/api/roadmap/topics/{topicKey}/resources",
    "controller": "RoadmapPageController",
    "auth": "Required",
    "summary": "Get learning resources for a roadmap topic",
    "area": "Roadmap / Coding Workspace",
    "component": "Roadmap page, progress, resources and coding questions",
    "file": "frontend/src/components/roadmap/ and frontend/src/components/coding/",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "List<TopicResourceResponseDTO>",
      "body": [
        {
          "title": "<string>",
          "url": "<string>"
        }
      ],
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/roadmap/RoadmapPageController.java"
  },
  {
    "service": "Roadmap",
    "method": "GET",
    "path": "/api/roadmap/questions",
    "controller": "RoadmapPageController",
    "auth": "Required",
    "summary": "Get coding questions for roadmap topics",
    "area": "Roadmap / Coding Workspace",
    "component": "Roadmap page, progress, resources and coding questions",
    "file": "frontend/src/components/roadmap/ and frontend/src/components/coding/",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "List<TopicQuestionResponseDTO>",
      "body": [
        {
          "topicId": "<string>",
          "topicName": "<string>",
          "questionId": "<uuid>",
          "questionNumber": 1,
          "questionText": "<string>"
        }
      ],
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/roadmap/RoadmapPageController.java"
  },
  {
    "service": "Revision Roadmaps",
    "method": "POST",
    "path": "/api/revision-roadmaps/milestone-failed",
    "controller": "RevisionRoadmapsController",
    "auth": "Required",
    "summary": "Queue an AI revision roadmap after a failed milestone",
    "area": "Roadmap / AI Revision Plan",
    "component": "Revision roadmap and checklist flow",
    "file": "frontend/src/components/roadmap/useRoadmapData.js",
    "response": {
      "statusCode": 202,
      "contentType": "application/json",
      "schema": "RevisionRoadmapStatusResponse",
      "body": {
        "success": true,
        "status": "<string>",
        "requestId": "<string>",
        "attemptId": "<string>",
        "skillSlug": "<string>",
        "adaptationId": "<string>",
        "message": "<string>",
        "updatedAt": "<ISO-8601 timestamp>"
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/roadmap/RevisionRoadmapsController.java"
  },
  {
    "service": "Revision Roadmaps",
    "method": "GET",
    "path": "/api/revision-roadmaps/status/{requestId}",
    "controller": "RevisionRoadmapsController",
    "auth": "Required",
    "summary": "Get revision roadmap generation status",
    "area": "Roadmap / AI Revision Plan",
    "component": "Revision roadmap and checklist flow",
    "file": "frontend/src/components/roadmap/useRoadmapData.js",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "RevisionRoadmapStatusResponse",
      "body": {
        "success": true,
        "status": "<string>",
        "requestId": "<string>",
        "attemptId": "<string>",
        "skillSlug": "<string>",
        "adaptationId": "<string>",
        "message": "<string>",
        "updatedAt": "<ISO-8601 timestamp>"
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/roadmap/RevisionRoadmapsController.java"
  },
  {
    "service": "Revision Roadmaps",
    "method": "GET",
    "path": "/api/revision-roadmaps/me",
    "controller": "RevisionRoadmapsController",
    "auth": "Required",
    "summary": "List revision roadmaps for the current user",
    "area": "Roadmap / AI Revision Plan",
    "component": "Revision roadmap and checklist flow",
    "file": "frontend/src/components/roadmap/useRoadmapData.js",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "JSON string returned by RevisionRoadmapsService",
      "body": "<string>",
      "note": "The controller returns ResponseEntity<String>; the exact serialized JSON is produced by the service and is not expanded here."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/roadmap/RevisionRoadmapsController.java"
  },
  {
    "service": "Revision Roadmaps",
    "method": "PATCH",
    "path": "/api/revision-roadmaps/{adaptationId}/checklist",
    "controller": "RevisionRoadmapsController",
    "auth": "Required",
    "summary": "Update a revision checklist item",
    "area": "Roadmap / AI Revision Plan",
    "component": "Revision roadmap and checklist flow",
    "file": "frontend/src/components/roadmap/useRoadmapData.js",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "JSON string returned by RevisionRoadmapsService",
      "body": "<string>",
      "note": "The controller returns ResponseEntity<String>; the exact serialized JSON is produced by the service and is not expanded here."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/roadmap/RevisionRoadmapsController.java"
  },
  {
    "service": "Mentor",
    "method": "GET",
    "path": "/api/mentor/categories",
    "controller": "MentorController",
    "auth": "Required",
    "summary": "List available skill categories",
    "area": "Mentor Dashboard / Onboarding",
    "component": "Mentor profile, dashboard and student views",
    "file": "frontend/src/components/mentor/",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "List<SkillCategoryResponse>",
      "body": [
        {
          "id": "<uuid>",
          "name": "<string>",
          "slug": "<string>"
        }
      ],
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/mentor/MentorController.java"
  },
  {
    "service": "Mentor",
    "method": "POST",
    "path": "/api/mentor/onboard",
    "controller": "MentorController",
    "auth": "Required",
    "summary": "Onboard the authenticated user as a mentor",
    "area": "Mentor Dashboard / Onboarding",
    "component": "Mentor profile, dashboard and student views",
    "file": "frontend/src/components/mentor/",
    "response": {
      "statusCode": 201,
      "contentType": "application/json",
      "schema": "MentorOnboardResponse",
      "body": {
        "userId": "<uuid>",
        "email": "<string>",
        "roles": [
          "USER",
          "MENTOR"
        ],
        "roleAdded": true,
        "profileCreated": true,
        "profile": {
          "id": "<uuid>",
          "userId": "<uuid>",
          "mentorKey": "<string>",
          "active": true,
          "createdAt": "<ISO-8601 timestamp>",
          "updatedAt": "<ISO-8601 timestamp>"
        },
        "message": "<string>"
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/mentor/MentorController.java"
  },
  {
    "service": "Mentor",
    "method": "POST",
    "path": "/api/mentor/profile",
    "controller": "MentorController",
    "auth": "Required",
    "summary": "Create or retrieve the mentor profile",
    "area": "Mentor Dashboard / Onboarding",
    "component": "Mentor profile, dashboard and student views",
    "file": "frontend/src/components/mentor/",
    "response": {
      "statusCode": 201,
      "contentType": "application/json",
      "schema": "MentorProfileResponse",
      "body": {
        "id": "<uuid>",
        "userId": "<uuid>",
        "mentorKey": "<string>",
        "active": true,
        "createdAt": "<ISO-8601 timestamp>",
        "updatedAt": "<ISO-8601 timestamp>"
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/mentor/MentorController.java"
  },
  {
    "service": "Mentor",
    "method": "GET",
    "path": "/api/mentor/profile",
    "controller": "MentorController",
    "auth": "Required",
    "summary": "Get the current mentor profile",
    "area": "Mentor Dashboard / Onboarding",
    "component": "Mentor profile, dashboard and student views",
    "file": "frontend/src/components/mentor/",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "MentorProfileResponse",
      "body": {
        "id": "<uuid>",
        "userId": "<uuid>",
        "mentorKey": "<string>",
        "active": true,
        "createdAt": "<ISO-8601 timestamp>",
        "updatedAt": "<ISO-8601 timestamp>"
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/mentor/MentorController.java"
  },
  {
    "service": "Mentor",
    "method": "POST",
    "path": "/api/mentor/join",
    "controller": "MentorController",
    "auth": "Required",
    "summary": "Join a mentor programme or track",
    "area": "Mentor Dashboard / Onboarding",
    "component": "Mentor profile, dashboard and student views",
    "file": "frontend/src/components/mentor/",
    "response": {
      "statusCode": 201,
      "contentType": "application/json",
      "schema": "JoinMentorResponse",
      "body": {
        "linkId": "<uuid>",
        "mentorId": "<uuid>",
        "mentorName": "<string>",
        "studentId": "<uuid>",
        "status": "<string>",
        "linkedAt": "<ISO-8601 timestamp>"
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/mentor/MentorController.java"
  },
  {
    "service": "Mentor",
    "method": "GET",
    "path": "/api/mentor/students",
    "controller": "MentorController",
    "auth": "Required",
    "summary": "List students associated with the mentor",
    "area": "Mentor Dashboard / Onboarding",
    "component": "Mentor profile, dashboard and student views",
    "file": "frontend/src/components/mentor/",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "List<MentorStudentSummaryDTO>",
      "body": [
        {
          "studentId": "<uuid>",
          "fullName": "<string>",
          "email": "<string>",
          "username": "<string>",
          "studentStatus": "<string>",
          "status": "<string>",
          "linkedAt": "<ISO-8601 timestamp>",
          "latestIrtScore": 0,
          "completedAssessments": 0
        }
      ],
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/mentor/MentorController.java"
  },
  {
    "service": "Mentor",
    "method": "GET",
    "path": "/api/mentor/dashboard",
    "controller": "MentorController",
    "auth": "Required",
    "summary": "Get mentor dashboard summary",
    "area": "Mentor Dashboard / Onboarding",
    "component": "Mentor profile, dashboard and student views",
    "file": "frontend/src/components/mentor/",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "MentorDashboardResponse",
      "body": {
        "totalStudents": 0,
        "activeStudents": 0,
        "averageIrtScore": 0,
        "studentsIncludedInAverage": 0,
        "studentsCompletedIrt": 0,
        "studentsNotAttemptedIrt": 0
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/mentor/MentorController.java"
  },
  {
    "service": "Mentor Monitoring",
    "method": "GET",
    "path": "/api/mentor/tracks/{trackId}/students",
    "controller": "MentorMonitoringController",
    "auth": "Required",
    "summary": "List students enrolled in a mentor track",
    "area": "Mentor Dashboard / Student Progress",
    "component": "Track student and progress monitoring",
    "file": "frontend/src/components/mentor/",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "List<TrackStudentSummaryDTO>",
      "body": [
        {
          "studentId": "<uuid>",
          "fullName": "<string>",
          "email": "<string>",
          "username": "<string>",
          "enrollmentStatus": "<string>",
          "enrolledAt": "<ISO-8601 timestamp>",
          "completedSkills": 0,
          "pendingSkills": 0,
          "totalSkills": 0,
          "completionPercentage": 0,
          "latestIrtScore": 0
        }
      ],
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/mentor/MentorMonitoringController.java"
  },
  {
    "service": "Mentor Monitoring",
    "method": "GET",
    "path": "/api/mentor/students/{studentId}/progress",
    "controller": "MentorMonitoringController",
    "auth": "Required",
    "summary": "Get detailed progress for a student",
    "area": "Mentor Dashboard / Student Progress",
    "component": "Track student and progress monitoring",
    "file": "frontend/src/components/mentor/",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "DetailedStudentProgressResponse",
      "body": {
        "studentId": "<uuid>",
        "fullName": "<string>",
        "email": "<string>",
        "username": "<string>",
        "profilePictureUrl": "<string>",
        "bio": "<string>",
        "studentStatus": "<string>",
        "linkStatus": "<string>",
        "linkedAt": "<ISO-8601 timestamp>",
        "trackId": "<uuid>",
        "trackName": "<string>",
        "enrollmentStatus": "<string>",
        "enrolledAt": "<ISO-8601 timestamp>",
        "totalSkills": 0,
        "completedSkills": 0,
        "pendingSkills": 0,
        "completionPercentage": 0,
        "unlockedSkills": 0,
        "completedRoadmapTopics": 0,
        "completedRoadmapNodes": 0,
        "latestIrtScore": 0,
        "skillMasteries": [
          {
            "skillId": "<uuid>",
            "name": "<string>",
            "slug": "<string>",
            "difficultyLevel": "<string>",
            "status": "<string>",
            "masteryScore": 0,
            "updatedAt": "<ISO-8601 timestamp>"
          }
        ],
        "irtAttempts": []
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/mentor/MentorMonitoringController.java"
  },
  {
    "service": "Mentor Tracks",
    "method": "GET",
    "path": "/api/mentor/tracks",
    "controller": "MentorTrackController",
    "auth": "Required",
    "summary": "List tracks owned by the mentor",
    "area": "Mentor Dashboard / Track Management",
    "component": "Track and skill management",
    "file": "frontend/src/components/mentor/MentorSkillManagement.jsx",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "List<TrackResponse>",
      "body": [
        {
          "id": "<uuid>",
          "name": "<string>",
          "slug": "<string>",
          "description": "<string>",
          "active": true,
          "mentorId": "<uuid>",
          "status": "<string>",
          "validated": true,
          "lastValidatedAt": "<ISO-8601 timestamp>"
        }
      ],
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/mentor/MentorTrackController.java"
  },
  {
    "service": "Mentor Tracks",
    "method": "GET",
    "path": "/api/mentor/tracks/{id}/skills",
    "controller": "MentorTrackController",
    "auth": "Required",
    "summary": "List skills in a mentor track",
    "area": "Mentor Dashboard / Track Management",
    "component": "Track and skill management",
    "file": "frontend/src/components/mentor/MentorSkillManagement.jsx",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "List<SkillResponse>",
      "body": [
        {
          "id": "<uuid>",
          "trackId": "<uuid>",
          "categoryId": "<uuid>",
          "categoryName": "<string>",
          "name": "<string>",
          "slug": "<string>",
          "description": "<string>",
          "difficultyLevel": "<string>",
          "sortOrder": 1,
          "active": true
        }
      ],
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/mentor/MentorTrackController.java"
  },
  {
    "service": "Mentor Tracks",
    "method": "POST",
    "path": "/api/mentor/tracks",
    "controller": "MentorTrackController",
    "auth": "Required",
    "summary": "Create a mentor track",
    "area": "Mentor Dashboard / Track Management",
    "component": "Track and skill management",
    "file": "frontend/src/components/mentor/MentorSkillManagement.jsx",
    "response": {
      "statusCode": 201,
      "contentType": "application/json",
      "schema": "TrackResponse or SkillResponse",
      "body": {
        "id": "<uuid>",
        "name": "<string>",
        "slug": "<string>",
        "description": "<string>",
        "active": true,
        "mentorId": "<uuid>",
        "status": "<string>",
        "validated": false,
        "lastValidatedAt": null
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/mentor/MentorTrackController.java"
  },
  {
    "service": "Mentor Tracks",
    "method": "POST",
    "path": "/api/mentor/tracks/{id}/skills",
    "controller": "MentorTrackController",
    "auth": "Required",
    "summary": "Add a skill to a mentor track",
    "area": "Mentor Dashboard / Track Management",
    "component": "Track and skill management",
    "file": "frontend/src/components/mentor/MentorSkillManagement.jsx",
    "response": {
      "statusCode": 201,
      "contentType": "application/json",
      "schema": "TrackResponse or SkillResponse",
      "body": {
        "id": "<uuid>",
        "trackId": "<uuid>",
        "categoryId": "<uuid>",
        "categoryName": "<string>",
        "name": "<string>",
        "slug": "<string>",
        "description": "<string>",
        "difficultyLevel": "<string>",
        "sortOrder": 1,
        "active": true
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/mentor/MentorTrackController.java"
  },
  {
    "service": "Mentor Tracks",
    "method": "PUT",
    "path": "/api/mentor/tracks/{id}/skills/{skillId}",
    "controller": "MentorTrackController",
    "auth": "Required",
    "summary": "Update a skill in a mentor track",
    "area": "Mentor Dashboard / Track Management",
    "component": "Track and skill management",
    "file": "frontend/src/components/mentor/MentorSkillManagement.jsx",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "TrackResponse or SkillResponse",
      "body": {
        "id": "<uuid>",
        "trackId": "<uuid>",
        "categoryId": "<uuid>",
        "categoryName": "<string>",
        "name": "<string>",
        "slug": "<string>",
        "description": "<string>",
        "difficultyLevel": "<string>",
        "sortOrder": 1,
        "active": true
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/mentor/MentorTrackController.java"
  },
  {
    "service": "Mentor Tracks",
    "method": "POST",
    "path": "/api/mentor/tracks/{id}/skills/{skillId}/prerequisites",
    "controller": "MentorTrackController",
    "auth": "Required",
    "summary": "Add prerequisite dependencies to a skill",
    "area": "Mentor Dashboard / Track Management",
    "component": "Track and skill management",
    "file": "frontend/src/components/mentor/MentorSkillManagement.jsx",
    "response": {
      "statusCode": 201,
      "contentType": "application/json",
      "schema": "List<SkillDependencyResponseDTO>",
      "body": [
        {
          "id": "<uuid>",
          "prerequisiteSkillId": "<uuid>",
          "prerequisiteSkillName": "<string>",
          "dependentSkillId": "<uuid>",
          "dependentSkillName": "<string>"
        }
      ],
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/mentor/MentorTrackController.java"
  },
  {
    "service": "Mentor Tracks",
    "method": "DELETE",
    "path": "/api/mentor/tracks/{id}/skills/{skillId}",
    "controller": "MentorTrackController",
    "auth": "Required",
    "summary": "Remove a skill from a mentor track",
    "area": "Mentor Dashboard / Track Management",
    "component": "Track and skill management",
    "file": "frontend/src/components/mentor/MentorSkillManagement.jsx",
    "response": {
      "statusCode": 204,
      "contentType": null,
      "schema": "No response body",
      "body": null,
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/mentor/MentorTrackController.java"
  },
  {
    "service": "Mentor Tracks",
    "method": "POST",
    "path": "/api/mentor/tracks/{id}/publish",
    "controller": "MentorTrackController",
    "auth": "Required",
    "summary": "Publish a mentor track",
    "area": "Mentor Dashboard / Track Management",
    "component": "Track and skill management",
    "file": "frontend/src/components/mentor/MentorSkillManagement.jsx",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "TrackPublishResponse",
      "body": {
        "trackId": "<uuid>",
        "slug": "<string>",
        "status": "<string>",
        "active": true,
        "validatedAt": "<ISO-8601 timestamp>"
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/mentor/MentorTrackController.java"
  },
  {
    "service": "Mentor Content",
    "method": "GET",
    "path": "/api/mentor/tracks/{trackId}/skills/{skillId}/resources",
    "controller": "MentorContentController",
    "auth": "Required",
    "summary": "List resources for a skill",
    "area": "Mentor Dashboard / Skill Content",
    "component": "Resources and assessment authoring",
    "file": "frontend/src/components/mentor/",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "List<SkillResourceResponse>",
      "body": [
        {
          "id": "<uuid>",
          "skillId": "<uuid>",
          "type": "<string>",
          "title": "<string>",
          "url": "<string>",
          "description": "<string>",
          "approved": true,
          "createdAt": "<ISO-8601 timestamp>",
          "updatedAt": "<ISO-8601 timestamp>"
        }
      ],
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/mentor/MentorContentController.java"
  },
  {
    "service": "Mentor Content",
    "method": "POST",
    "path": "/api/mentor/tracks/{trackId}/skills/{skillId}/resources",
    "controller": "MentorContentController",
    "auth": "Required",
    "summary": "Create or update a skill resource",
    "area": "Mentor Dashboard / Skill Content",
    "component": "Resources and assessment authoring",
    "file": "frontend/src/components/mentor/",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "SkillResourceResponse",
      "body": {
        "id": "<uuid>",
        "skillId": "<uuid>",
        "type": "<string>",
        "title": "<string>",
        "url": "<string>",
        "description": "<string>",
        "approved": true,
        "createdAt": "<ISO-8601 timestamp>",
        "updatedAt": "<ISO-8601 timestamp>"
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/mentor/MentorContentController.java"
  },
  {
    "service": "Mentor Content",
    "method": "POST",
    "path": "/api/mentor/tracks/{trackId}/skills/{skillId}/ai/assessments",
    "controller": "MentorContentController",
    "auth": "Required",
    "summary": "Queue AI generation of skill assessments",
    "area": "Mentor Dashboard / Skill Content",
    "component": "Resources and assessment authoring",
    "file": "frontend/src/components/mentor/",
    "response": {
      "statusCode": 202,
      "contentType": "application/json",
      "schema": "MentorAiJobResponse",
      "body": {
        "jobId": "<uuid>",
        "jobType": "<string>",
        "trackId": "<uuid>",
        "skillId": "<uuid>",
        "status": "<string>",
        "draftPayload": {},
        "errorMessage": null,
        "retryCount": 0,
        "createdAt": "<ISO-8601 timestamp>",
        "updatedAt": "<ISO-8601 timestamp>",
        "completedAt": null
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/mentor/MentorContentController.java"
  },
  {
    "service": "Mentor Content",
    "method": "GET",
    "path": "/api/mentor/tracks/{trackId}/skills/{skillId}/assessments",
    "controller": "MentorContentController",
    "auth": "Required",
    "summary": "List assessment questions for a skill",
    "area": "Mentor Dashboard / Skill Content",
    "component": "Resources and assessment authoring",
    "file": "frontend/src/components/mentor/",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "List<MentorAssessmentQuestionDTO>",
      "body": [
        {
          "id": "<uuid>",
          "questionText": "<string>",
          "questionType": "<string>",
          "options": [],
          "correctAnswer": "<string>",
          "explanation": "<string>",
          "difficulty": "<string>",
          "difficultyParameter": 0,
          "active": true,
          "createdAt": "<ISO-8601 timestamp>"
        }
      ],
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/mentor/MentorContentController.java"
  },
  {
    "service": "Mentor Content",
    "method": "PATCH",
    "path": "/api/mentor/tracks/{trackId}/skills/{skillId}/assessments/{questionId}",
    "controller": "MentorContentController",
    "auth": "Required",
    "summary": "Update the status of an assessment question",
    "area": "Mentor Dashboard / Skill Content",
    "component": "Resources and assessment authoring",
    "file": "frontend/src/components/mentor/",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "MentorAssessmentQuestionDTO",
      "body": {
        "id": "<uuid>",
        "questionText": "<string>",
        "questionType": "<string>",
        "options": [],
        "correctAnswer": "<string>",
        "explanation": "<string>",
        "difficulty": "<string>",
        "difficultyParameter": 0,
        "active": true,
        "createdAt": "<ISO-8601 timestamp>"
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/mentor/MentorContentController.java"
  },
  {
    "service": "Mentor AI",
    "method": "POST",
    "path": "/api/mentor/tracks/{trackId}/ai/skills",
    "controller": "MentorAiController",
    "auth": "Required",
    "summary": "Request AI-generated skill suggestions for a track",
    "area": "Mentor Dashboard / AI Track Builder",
    "component": "AI skill generation and draft review",
    "file": "frontend/src/components/mentor/",
    "response": {
      "statusCode": 202,
      "contentType": "application/json",
      "schema": "MentorAiJobResponse",
      "body": {
        "jobId": "<uuid>",
        "jobType": "<string>",
        "trackId": "<uuid>",
        "skillId": null,
        "status": "<string>",
        "draftPayload": {},
        "errorMessage": null,
        "retryCount": 0,
        "createdAt": "<ISO-8601 timestamp>",
        "updatedAt": "<ISO-8601 timestamp>",
        "completedAt": null
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/mentor/MentorAiController.java"
  },
  {
    "service": "Mentor AI",
    "method": "GET",
    "path": "/api/mentor/tracks/{trackId}/ai/draft",
    "controller": "MentorAiController",
    "auth": "Required",
    "summary": "Get the generated AI skill draft",
    "area": "Mentor Dashboard / AI Track Builder",
    "component": "AI skill generation and draft review",
    "file": "frontend/src/components/mentor/",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "MentorAiJobResponse",
      "body": {
        "jobId": "<uuid>",
        "jobType": "<string>",
        "trackId": "<uuid>",
        "skillId": null,
        "status": "<string>",
        "draftPayload": {},
        "errorMessage": null,
        "retryCount": 0,
        "createdAt": "<ISO-8601 timestamp>",
        "updatedAt": "<ISO-8601 timestamp>",
        "completedAt": null
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/mentor/MentorAiController.java"
  },
  {
    "service": "Mentor AI",
    "method": "PUT",
    "path": "/api/mentor/tracks/{trackId}/ai/draft",
    "controller": "MentorAiController",
    "auth": "Required",
    "summary": "Update the generated AI skill draft",
    "area": "Mentor Dashboard / AI Track Builder",
    "component": "AI skill generation and draft review",
    "file": "frontend/src/components/mentor/",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "MentorAiJobResponse",
      "body": {
        "jobId": "<uuid>",
        "jobType": "<string>",
        "trackId": "<uuid>",
        "skillId": null,
        "status": "<string>",
        "draftPayload": {},
        "errorMessage": null,
        "retryCount": 0,
        "createdAt": "<ISO-8601 timestamp>",
        "updatedAt": "<ISO-8601 timestamp>",
        "completedAt": null
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/mentor/MentorAiController.java"
  },
  {
    "service": "Mentor AI",
    "method": "POST",
    "path": "/api/mentor/tracks/{trackId}/ai/draft/approve",
    "controller": "MentorAiController",
    "auth": "Required",
    "summary": "Approve the generated AI skill draft",
    "area": "Mentor Dashboard / AI Track Builder",
    "component": "AI skill generation and draft review",
    "file": "frontend/src/components/mentor/",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "ApproveAiSkillDraftResponse",
      "body": {
        "jobId": "<uuid>",
        "trackId": "<uuid>",
        "skillsCreated": 0,
        "dependenciesCreated": 0,
        "skills": []
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/mentor/MentorAiController.java"
  },
  {
    "service": "Mentor AI",
    "method": "DELETE",
    "path": "/api/mentor/tracks/{trackId}/ai/draft",
    "controller": "MentorAiController",
    "auth": "Required",
    "summary": "Reject and delete the generated AI skill draft",
    "area": "Mentor Dashboard / AI Track Builder",
    "component": "AI skill generation and draft review",
    "file": "frontend/src/components/mentor/",
    "response": {
      "statusCode": 204,
      "contentType": null,
      "schema": "No response body",
      "body": null,
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/mentor/MentorAiController.java"
  },
  {
    "service": "Student Tracks",
    "method": "GET",
    "path": "/api/student/tracks",
    "controller": "StudentTrackController",
    "auth": "Required",
    "summary": "Discover tracks available to the student",
    "area": "Dashboard / Track Discovery",
    "component": "Student track discovery and enrollment",
    "file": "frontend/src/components/dashboard/",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "List<StudentTrackDiscoveryDTO>",
      "body": [
        {
          "trackId": "<uuid>",
          "trackName": "<string>",
          "trackSlug": "<string>",
          "description": "<string>",
          "mentorId": "<uuid>",
          "mentorName": "<string>",
          "enrollmentStatus": "<string>",
          "skills": [
            {
              "skillId": "<uuid>",
              "name": "<string>",
              "slug": "<string>",
              "difficultyLevel": "<string>",
              "sortOrder": 1
            }
          ]
        }
      ],
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/mentor/StudentTrackController.java"
  },
  {
    "service": "Student Tracks",
    "method": "POST",
    "path": "/api/tracks/{trackId}/enroll",
    "controller": "StudentTrackController",
    "auth": "Required",
    "summary": "Enroll the current student in a track",
    "area": "Dashboard / Track Discovery",
    "component": "Student track discovery and enrollment",
    "file": "frontend/src/components/dashboard/",
    "response": {
      "statusCode": 201,
      "contentType": "application/json",
      "schema": "StudentTrackEnrollmentResponse",
      "body": {
        "enrollmentId": "<uuid>",
        "studentId": "<uuid>",
        "trackId": "<uuid>",
        "trackSlug": "<string>",
        "trackName": "<string>",
        "status": "<string>",
        "enrolledAt": "<ISO-8601 timestamp>"
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/mentor/StudentTrackController.java"
  },
  {
    "service": "Major Projects",
    "method": "GET",
    "path": "/api/major-projects/random",
    "controller": "MajorProjectQuestionController",
    "auth": "Required",
    "summary": "Get a random major-project question for a track",
    "area": "Major Project",
    "component": "Major project question and submission flow",
    "file": "frontend/src/components/majorproject/MajorProject.jsx",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "MajorProjectApiResponse<MajorProjectQuestionResponseDTO>",
      "body": {
        "success": true,
        "message": "<string>",
        "data": {
          "id": "<uuid>",
          "trackId": "<uuid>",
          "questionNumber": 1,
          "title": "<string>",
          "questionText": "<string>",
          "requirements": [
            "<string>"
          ]
        }
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/majorproject/MajorProjectQuestionController.java"
  },
  {
    "service": "GitHub Repository",
    "method": "POST",
    "path": "/api/github/repository",
    "controller": "GitHubRepositoryController",
    "auth": "Required",
    "summary": "Create a GitHub repository record for a track",
    "area": "Major Project / GitHub Setup",
    "component": "Repository linking and management",
    "file": "frontend/src/components/majorproject/MajorProject.jsx",
    "response": {
      "statusCode": 201,
      "contentType": "application/json",
      "schema": "GitHubRepositoryResponseDTO",
      "body": {
        "id": "<uuid>",
        "userId": "<uuid>",
        "trackId": "<uuid>",
        "trackSlug": "<string>",
        "trackName": "<string>",
        "repoUrl": "<string>",
        "owner": "<string>",
        "repoName": "<string>",
        "createdAt": "<ISO-8601 timestamp>",
        "updatedAt": "<ISO-8601 timestamp>"
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/github/GitHubRepositoryController.java"
  },
  {
    "service": "GitHub Repository",
    "method": "GET",
    "path": "/api/github/repository",
    "controller": "GitHubRepositoryController",
    "auth": "Required",
    "summary": "Get the repository record for a track",
    "area": "Major Project / GitHub Setup",
    "component": "Repository linking and management",
    "file": "frontend/src/components/majorproject/MajorProject.jsx",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "GitHubRepositoryResponseDTO",
      "body": {
        "id": "<uuid>",
        "userId": "<uuid>",
        "trackId": "<uuid>",
        "trackSlug": "<string>",
        "trackName": "<string>",
        "repoUrl": "<string>",
        "owner": "<string>",
        "repoName": "<string>",
        "createdAt": "<ISO-8601 timestamp>",
        "updatedAt": "<ISO-8601 timestamp>"
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/github/GitHubRepositoryController.java"
  },
  {
    "service": "GitHub Repository",
    "method": "GET",
    "path": "/api/github/repository/all",
    "controller": "GitHubRepositoryController",
    "auth": "Required",
    "summary": "List all repository records for the current user",
    "area": "Major Project / GitHub Setup",
    "component": "Repository linking and management",
    "file": "frontend/src/components/majorproject/MajorProject.jsx",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "List<GitHubRepositoryResponseDTO>",
      "body": [
        {
          "id": "<uuid>",
          "userId": "<uuid>",
          "trackId": "<uuid>",
          "trackSlug": "<string>",
          "trackName": "<string>",
          "repoUrl": "<string>",
          "owner": "<string>",
          "repoName": "<string>",
          "createdAt": "<ISO-8601 timestamp>",
          "updatedAt": "<ISO-8601 timestamp>"
        }
      ],
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/github/GitHubRepositoryController.java"
  },
  {
    "service": "GitHub Repository",
    "method": "PUT",
    "path": "/api/github/repository",
    "controller": "GitHubRepositoryController",
    "auth": "Required",
    "summary": "Update a GitHub repository record",
    "area": "Major Project / GitHub Setup",
    "component": "Repository linking and management",
    "file": "frontend/src/components/majorproject/MajorProject.jsx",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "GitHubRepositoryResponseDTO",
      "body": {
        "id": "<uuid>",
        "userId": "<uuid>",
        "trackId": "<uuid>",
        "trackSlug": "<string>",
        "trackName": "<string>",
        "repoUrl": "<string>",
        "owner": "<string>",
        "repoName": "<string>",
        "createdAt": "<ISO-8601 timestamp>",
        "updatedAt": "<ISO-8601 timestamp>"
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/github/GitHubRepositoryController.java"
  },
  {
    "service": "GitHub Repository",
    "method": "DELETE",
    "path": "/api/github/repository",
    "controller": "GitHubRepositoryController",
    "auth": "Required",
    "summary": "Delete a repository record for a track",
    "area": "Major Project / GitHub Setup",
    "component": "Repository linking and management",
    "file": "frontend/src/components/majorproject/MajorProject.jsx",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "Map<String,String>",
      "body": {
        "message": "<string>"
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/github/GitHubRepositoryController.java"
  },
  {
    "service": "GitHub Verification",
    "method": "POST",
    "path": "/api/github/verify/start",
    "controller": "GitHubVerificationController",
    "auth": "Required",
    "summary": "Start a GitHub verification session",
    "area": "GitHub Assessment",
    "component": "Repository verification and assessment flow",
    "file": "frontend/src/components/github/GithubAssessment.jsx",
    "response": {
      "statusCode": 202,
      "contentType": "application/json",
      "schema": "GitHubVerificationStatusResponse",
      "body": {
        "success": true,
        "requestId": "<string>",
        "sessionId": "<string>",
        "eventId": "<string>",
        "status": "<string>",
        "kafkaSynced": true,
        "repositoryFullName": "<string>",
        "branch": "<string>",
        "commitSha": "<string>",
        "targetPath": "<string>",
        "topicOrMilestone": "<string>",
        "skillSlug": "<string>",
        "skillStatus": "<string>",
        "attemptsUsed": 0,
        "maxAttempts": 0,
        "attemptsRemaining": 0,
        "verification": {},
        "questions": [],
        "evaluation": null,
        "errorMessage": null,
        "updatedAt": "<ISO-8601 timestamp>"
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/github/GitHubVerificationController.java"
  },
  {
    "service": "GitHub Verification",
    "method": "POST",
    "path": "/api/github/verify/{sessionId}/submit",
    "controller": "GitHubVerificationController",
    "auth": "Required",
    "summary": "Submit answers for a verification session",
    "area": "GitHub Assessment",
    "component": "Repository verification and assessment flow",
    "file": "frontend/src/components/github/GithubAssessment.jsx",
    "response": {
      "statusCode": 202,
      "contentType": "application/json",
      "schema": "GitHubVerificationStatusResponse",
      "body": {
        "success": true,
        "requestId": "<string>",
        "sessionId": "<string>",
        "eventId": "<string>",
        "status": "<string>",
        "kafkaSynced": true,
        "repositoryFullName": "<string>",
        "branch": "<string>",
        "commitSha": "<string>",
        "targetPath": "<string>",
        "topicOrMilestone": "<string>",
        "skillSlug": "<string>",
        "skillStatus": "<string>",
        "attemptsUsed": 0,
        "maxAttempts": 0,
        "attemptsRemaining": 0,
        "verification": {},
        "questions": [],
        "evaluation": null,
        "errorMessage": null,
        "updatedAt": "<ISO-8601 timestamp>"
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/github/GitHubVerificationController.java"
  },
  {
    "service": "GitHub Verification",
    "method": "GET",
    "path": "/api/github/verify/requests/{requestId}/status",
    "controller": "GitHubVerificationController",
    "auth": "Required",
    "summary": "Get verification request status",
    "area": "GitHub Assessment",
    "component": "Repository verification and assessment flow",
    "file": "frontend/src/components/github/GithubAssessment.jsx",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "GitHubVerificationStatusResponse",
      "body": {
        "success": true,
        "requestId": "<string>",
        "sessionId": "<string>",
        "eventId": "<string>",
        "status": "<string>",
        "kafkaSynced": true,
        "repositoryFullName": "<string>",
        "branch": "<string>",
        "commitSha": "<string>",
        "targetPath": "<string>",
        "topicOrMilestone": "<string>",
        "skillSlug": "<string>",
        "skillStatus": "<string>",
        "attemptsUsed": 0,
        "maxAttempts": 0,
        "attemptsRemaining": 0,
        "verification": {},
        "questions": [],
        "evaluation": null,
        "errorMessage": null,
        "updatedAt": "<ISO-8601 timestamp>"
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/github/GitHubVerificationController.java"
  },
  {
    "service": "GitHub Verification",
    "method": "GET",
    "path": "/api/github/verify/sessions/{sessionId}/status",
    "controller": "GitHubVerificationController",
    "auth": "Required",
    "summary": "Get verification session status",
    "area": "GitHub Assessment",
    "component": "Repository verification and assessment flow",
    "file": "frontend/src/components/github/GithubAssessment.jsx",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "GitHubVerificationStatusResponse",
      "body": {
        "success": true,
        "requestId": "<string>",
        "sessionId": "<string>",
        "eventId": "<string>",
        "status": "<string>",
        "kafkaSynced": true,
        "repositoryFullName": "<string>",
        "branch": "<string>",
        "commitSha": "<string>",
        "targetPath": "<string>",
        "topicOrMilestone": "<string>",
        "skillSlug": "<string>",
        "skillStatus": "<string>",
        "attemptsUsed": 0,
        "maxAttempts": 0,
        "attemptsRemaining": 0,
        "verification": {},
        "questions": [],
        "evaluation": null,
        "errorMessage": null,
        "updatedAt": "<ISO-8601 timestamp>"
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/github/GitHubVerificationController.java"
  },
  {
    "service": "GitHub Verification",
    "method": "GET",
    "path": "/api/github/verify/sessions",
    "controller": "GitHubVerificationController",
    "auth": "Required",
    "summary": "List the current user's verification sessions",
    "area": "GitHub Assessment",
    "component": "Repository verification and assessment flow",
    "file": "frontend/src/components/github/GithubAssessment.jsx",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "List<GitHubVerificationStatusResponse>",
      "body": [
        {
          "success": true,
          "requestId": "<string>",
          "sessionId": "<string>",
          "eventId": "<string>",
          "status": "<string>",
          "kafkaSynced": true,
          "repositoryFullName": "<string>",
          "branch": "<string>",
          "commitSha": "<string>",
          "targetPath": "<string>",
          "topicOrMilestone": "<string>",
          "skillSlug": "<string>",
          "skillStatus": "<string>",
          "attemptsUsed": 0,
          "maxAttempts": 0,
          "attemptsRemaining": 0,
          "verification": {},
          "questions": [],
          "evaluation": null,
          "errorMessage": null,
          "updatedAt": "<ISO-8601 timestamp>"
        }
      ],
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/github/GitHubVerificationController.java"
  },
  {
    "service": "Milestones",
    "method": "POST",
    "path": "/api/milestones/start",
    "controller": "MilestoneController",
    "auth": "Required",
    "summary": "Start a milestone assessment attempt",
    "area": "Assessment / Milestone",
    "component": "Milestone assessment flow",
    "file": "frontend/src/components/assessment/MilestoneAssessment.jsx",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "StartMilestoneResponse",
      "body": {
        "attemptId": "<string>",
        "skillId": "<string>",
        "skillSlug": "<string>",
        "skillName": "<string>",
        "nodeId": "<string>",
        "attemptNumber": 1,
        "totalQuestions": 0,
        "status": "<string>"
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/milestone/MilestoneController.java"
  },
  {
    "service": "Milestones",
    "method": "GET",
    "path": "/api/milestones/{attemptId}",
    "controller": "MilestoneController",
    "auth": "Required",
    "summary": "Get a milestone attempt and its questions",
    "area": "Assessment / Milestone",
    "component": "Milestone assessment flow",
    "file": "frontend/src/components/assessment/MilestoneAssessment.jsx",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "GetMilestoneResponse",
      "body": {
        "attemptId": "<string>",
        "status": "<string>",
        "totalQuestions": 0,
        "questions": [
          {
            "questionId": "<string>",
            "questionOrder": 1,
            "questionText": "<string>",
            "options": {
              "A": "<string>",
              "B": "<string>"
            },
            "selectedAnswer": null
          }
        ]
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/milestone/MilestoneController.java"
  },
  {
    "service": "Milestones",
    "method": "PATCH",
    "path": "/api/milestones/{attemptId}/answers/{questionId}",
    "controller": "MilestoneController",
    "auth": "Required",
    "summary": "Save an answer to a milestone question",
    "area": "Assessment / Milestone",
    "component": "Milestone assessment flow",
    "file": "frontend/src/components/assessment/MilestoneAssessment.jsx",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "SaveAnswerResponse",
      "body": {
        "attemptId": "<string>",
        "questionId": "<string>",
        "selectedAnswer": "<string>",
        "saved": true
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/milestone/MilestoneController.java"
  },
  {
    "service": "Milestones",
    "method": "POST",
    "path": "/api/milestones/{attemptId}/submit",
    "controller": "MilestoneController",
    "auth": "Required",
    "summary": "Submit a milestone assessment attempt",
    "area": "Assessment / Milestone",
    "component": "Milestone assessment flow",
    "file": "frontend/src/components/assessment/MilestoneAssessment.jsx",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "SubmitMilestoneResponse",
      "body": {
        "attemptId": "<string>",
        "status": "<string>",
        "totalQuestions": 0,
        "correctAnswers": 0,
        "incorrectAnswers": 0,
        "score": 0,
        "passed": false
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/milestone/MilestoneController.java"
  },
  {
    "service": "Skill Questions",
    "method": "GET",
    "path": "/api/skills/{skillId}/questions",
    "controller": "SkillQuestionController",
    "auth": "Required",
    "summary": "Get questions for a skill",
    "area": "Roadmap / Skill Assessment",
    "component": "Skill questions and unlock flow",
    "file": "frontend/src/components/roadmap/",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "List<Map<String,Object>>",
      "body": [
        {
          "id": "<string>",
          "questionText": "<string>",
          "options": {},
          "correctAnswer": "<string>",
          "difficulty": "<string>"
        }
      ],
      "note": "Exact map keys are taken from SkillQuestionService."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/skillUnlockQs/SkillQuestionController.java"
  },
  {
    "service": "Skill Questions",
    "method": "PATCH",
    "path": "/api/skills/{skillId}/unlock",
    "controller": "SkillQuestionController",
    "auth": "Required",
    "summary": "Unlock a skill for the current learner",
    "area": "Roadmap / Skill Assessment",
    "component": "Skill questions and unlock flow",
    "file": "frontend/src/components/roadmap/",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "Map<String,Object>",
      "body": {
        "skillId": "<string>",
        "slug": "<string>",
        "status": "<string>"
      },
      "note": "Exact map keys are taken from SkillQuestionService."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/skillUnlockQs/SkillQuestionController.java"
  },
  {
    "service": "Code Verification",
    "method": "POST",
    "path": "/api/code-verification/verify",
    "controller": "CodeVerificationController",
    "auth": "Required",
    "summary": "Verify a submitted coding solution",
    "area": "Coding Workspace",
    "component": "Submitted code verification",
    "file": "frontend/src/components/coding/CodeVerification.jsx",
    "response": {
      "statusCode": 501,
      "contentType": "application/json",
      "schema": "Map<String,String>",
      "body": {
        "message": "Code verification service is not implemented yet"
      },
      "note": "The backend controller is currently a stub and explicitly returns HTTP 501 Not Implemented."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/CodeVerification/CodeVerificationController.java"
  },
  {
    "service": "IRT Assessment",
    "method": "GET",
    "path": "/api/tracks/{trackSlug}/assessment/start",
    "controller": "AssessmentController",
    "auth": "Required",
    "summary": "Start or resume an adaptive assessment",
    "area": "Assessment / Skill Assessment",
    "component": "Adaptive skill assessment flow",
    "file": "frontend/src/components/assessment/Assessment.jsx",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "AssessmentStepResponse",
      "body": {
        "questionIndex": 0,
        "questionNumber": 1,
        "totalQuestions": 0,
        "completed": false,
        "skill": {
          "id": "<uuid>",
          "name": "<string>",
          "slug": "<string>",
          "categoryName": "<string>",
          "categoryId": "<uuid>",
          "status": "<string>"
        },
        "question": {
          "id": "<uuid>",
          "text": "<string>",
          "type": "<string>",
          "options": {},
          "difficulty": "<string>"
        }
      },
      "note": "Nested skill and question properties are taken from AssessmentSkillDTO and AssessmentQuestionDTO. The question DTO deliberately omits the correct answer and explanation."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/IrtAssessment/AssessmentController.java"
  },
  {
    "service": "IRT Assessment",
    "method": "POST",
    "path": "/api/tracks/{trackSlug}/assessment/answers",
    "controller": "AssessmentController",
    "auth": "Required",
    "summary": "Submit an answer in an adaptive assessment",
    "area": "Assessment / Skill Assessment",
    "component": "Adaptive skill assessment flow",
    "file": "frontend/src/components/assessment/Assessment.jsx",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "AnswerResultResponse",
      "body": {
        "correct": false,
        "correctAnswer": "<string>",
        "explanation": "<string>",
        "next": {
          "questionIndex": 0,
          "questionNumber": 1,
          "totalQuestions": 0,
          "completed": false,
          "skill": {
            "id": "<uuid>",
            "name": "<string>",
            "slug": "<string>",
            "categoryName": "<string>",
            "categoryId": "<uuid>",
            "status": "<string>"
          },
          "question": {
            "id": "<uuid>",
            "text": "<string>",
            "type": "<string>",
            "options": {},
            "difficulty": "<string>"
          }
        }
      },
      "note": "Nested skill and question properties are taken from AssessmentSkillDTO and AssessmentQuestionDTO. The question DTO deliberately omits the correct answer and explanation."
    },
    "sourcePath": "gateway/src/main/java/com/aiupskillingplatform/controllers/IrtAssessment/AssessmentController.java"
  },
  {
    "service": "AI Service · Mentor Content",
    "method": "POST",
    "path": "/api/roadmaps/mentor/skills",
    "controller": "mentor-content/routes.js",
    "auth": "Internal service auth",
    "summary": "Generate mentor track skill suggestions asynchronously through the AI service.",
    "area": "Mentor Dashboard / AI Track Builder",
    "component": "AI skill generation worker",
    "file": "services/ai-service/src/features/mentor-content/",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "Mentor AI worker response",
      "body": {
        "jobId": "<string>",
        "jobType": "<string>",
        "status": "COMPLETED",
        "draftPayload": {},
        "errorMessage": null
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "services/ai-service/src/features/mentor-content/routes.js"
  },
  {
    "service": "AI Service · Mentor Content",
    "method": "POST",
    "path": "/api/roadmaps/mentor/assessments",
    "controller": "mentor-content/routes.js",
    "auth": "Internal service auth",
    "summary": "Generate assessment questions for mentor content.",
    "area": "Mentor Dashboard / Skill Assessments",
    "component": "AI assessment generation worker",
    "file": "services/ai-service/src/features/mentor-content/",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "Mentor AI worker response",
      "body": {
        "jobId": "<string>",
        "jobType": "<string>",
        "status": "COMPLETED",
        "draftPayload": {},
        "errorMessage": null
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "services/ai-service/src/features/mentor-content/routes.js"
  },
  {
    "service": "AI Service · Revision Adaptation",
    "method": "POST",
    "path": "/api/roadmaps/milestone-failed",
    "controller": "revision-adaptation/routes.js",
    "auth": "Internal service auth",
    "summary": "Generate a revision adaptation after a failed milestone.",
    "area": "Roadmap / AI Revision Plan",
    "component": "Revision adaptation worker",
    "file": "services/ai-service/src/features/revision-adaptation/",
    "response": {
      "statusCode": 201,
      "contentType": "application/json",
      "schema": "{ success, data: MilestoneAdaptation }",
      "body": {
        "success": true,
        "data": {
          "userId": "<string>",
          "skillId": "<string>",
          "skillSlug": "<string>",
          "skillName": "<string>",
          "attemptId": "<string>",
          "requestId": "<string>",
          "score": 0,
          "totalQuestions": 8,
          "status": "ACTIVE",
          "percentComplete": 0,
          "summary": "<string>",
          "topics": [
            {
              "topicId": "<string>",
              "name": "<string>",
              "reason": "<string>",
              "keyPoints": [
                "<string>"
              ],
              "resources": [
                {
                  "title": "<string>",
                  "url": "<string>",
                  "type": "video",
                  "platform": "<string>",
                  "description": "<string>"
                }
              ]
            }
          ],
          "checklist": [
            {
              "itemId": "<string>",
              "topicId": "<string>",
              "task": "<string>",
              "completed": false
            }
          ],
          "generation": {
            "model": "<string>",
            "promptVersion": "<string>",
            "createdAt": "<ISO-8601 timestamp>"
          },
          "createdAt": "<ISO-8601 timestamp>",
          "updatedAt": "<ISO-8601 timestamp>"
        }
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "services/ai-service/src/features/revision-adaptation/routes.js"
  },
  {
    "service": "AI Service · Revision Adaptation",
    "method": "GET",
    "path": "/api/roadmaps/adaptations/me",
    "controller": "revision-adaptation/routes.js",
    "auth": "Internal service auth + user ID",
    "summary": "List the current user's milestone adaptations.",
    "area": "Roadmap / AI Revision Plan",
    "component": "Revision adaptation data API",
    "file": "services/ai-service/src/features/revision-adaptation/",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "{ success, data: MilestoneAdaptation | MilestoneAdaptation[] }",
      "body": {
        "success": true,
        "data": []
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "services/ai-service/src/features/revision-adaptation/routes.js"
  },
  {
    "service": "AI Service · Revision Adaptation",
    "method": "PATCH",
    "path": "/api/roadmaps/adaptations/{adaptationId}/checklist",
    "controller": "revision-adaptation/routes.js",
    "auth": "Internal service auth + user ID",
    "summary": "Update a milestone adaptation checklist item.",
    "area": "Roadmap / AI Revision Plan",
    "component": "Revision checklist API",
    "file": "services/ai-service/src/features/revision-adaptation/",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "{ success, data: MilestoneAdaptation }",
      "body": {
        "success": true,
        "data": {
          "_id": "<string>",
          "percentComplete": 0,
          "checklist": []
        }
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "services/ai-service/src/features/revision-adaptation/routes.js"
  },
  {
    "service": "Code Execution Engine",
    "method": "POST",
    "path": "/api/execute",
    "controller": "executeRoutes.js",
    "auth": "Internal service auth",
    "summary": "Execute submitted code using the selected language executor.",
    "area": "Coding Workspace",
    "component": "Code execution request handler",
    "file": "services/code-execution-engine/src/controllers/executeController.js",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "Code execution result",
      "body": {
        "success": true,
        "language": "<string>",
        "status": "SUCCESS",
        "phase": "EXECUTE",
        "stdout": "<string>",
        "stderr": "<string>",
        "exitCode": 0,
        "executionTimeMs": 0,
        "outputTruncated": false
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "services/code-execution-engine/src/routes/executeRoutes.js"
  },
  {
    "service": "GitHub Verification Service",
    "method": "POST",
    "path": "/api/verify/start",
    "controller": "verificationRoutes.js",
    "auth": "Internal service auth",
    "summary": "Start a repository verification session and generate questions.",
    "area": "GitHub Assessment",
    "component": "Verification session service",
    "file": "services/github-verification-service/src/controllers/verificationController.js",
    "response": {
      "statusCode": 201,
      "contentType": "application/json",
      "schema": "Verification session response",
      "body": {
        "success": true,
        "sessionId": "<string>",
        "requestId": "<string>",
        "targetPath": "<string>",
        "status": "<string>",
        "attemptsUsed": 0,
        "maxAttempts": 0,
        "attemptsRemaining": 0,
        "verification": {},
        "questions": [],
        "evaluation": {}
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "services/github-verification-service/src/routes/verificationRoutes.js"
  },
  {
    "service": "GitHub Verification Service",
    "method": "GET",
    "path": "/api/verify/by-request/{requestId}",
    "controller": "verificationRoutes.js",
    "auth": "Internal service auth",
    "summary": "Fetch a verification session by request ID.",
    "area": "GitHub Assessment",
    "component": "Verification session lookup",
    "file": "services/github-verification-service/src/controllers/verificationController.js",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "Verification session response",
      "body": {
        "success": true,
        "sessionId": "<string>",
        "requestId": "<string>",
        "targetPath": "<string>",
        "status": "<string>",
        "attemptsUsed": 0,
        "maxAttempts": 0,
        "attemptsRemaining": 0,
        "verification": {},
        "questions": [],
        "evaluation": {}
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "services/github-verification-service/src/routes/verificationRoutes.js"
  },
  {
    "service": "GitHub Verification Service",
    "method": "GET",
    "path": "/api/verify/{sessionId}",
    "controller": "verificationRoutes.js",
    "auth": "Internal service auth",
    "summary": "Fetch a verification session by session ID.",
    "area": "GitHub Assessment",
    "component": "Verification session lookup",
    "file": "services/github-verification-service/src/controllers/verificationController.js",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "Verification session response",
      "body": {
        "success": true,
        "sessionId": "<string>",
        "requestId": "<string>",
        "targetPath": "<string>",
        "status": "<string>",
        "attemptsUsed": 0,
        "maxAttempts": 0,
        "attemptsRemaining": 0,
        "verification": {},
        "questions": [],
        "evaluation": {}
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "services/github-verification-service/src/routes/verificationRoutes.js"
  },
  {
    "service": "GitHub Verification Service",
    "method": "POST",
    "path": "/api/verify/{sessionId}/submit",
    "controller": "verificationRoutes.js",
    "auth": "Internal service auth",
    "summary": "Submit and evaluate answers for a verification session.",
    "area": "GitHub Assessment",
    "component": "Verification answer evaluator",
    "file": "services/github-verification-service/src/controllers/verificationController.js",
    "response": {
      "statusCode": 200,
      "contentType": "application/json",
      "schema": "Verification answer evaluation",
      "body": {
        "success": true,
        "sessionId": "<string>",
        "status": "<string>",
        "passed": false,
        "attemptsUsed": 0,
        "maxAttempts": 0,
        "attemptsRemaining": 0,
        "evaluation": {}
      },
      "note": "Response fields are taken from the backend controller/DTO; sample values are placeholders."
    },
    "sourcePath": "services/github-verification-service/src/routes/verificationRoutes.js"
  }
];
