from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from langchain_helper import get_ai_response

app = FastAPI()

# Allow React frontend to talk to FastAPI backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # You can replace "*" with your frontend URL for security
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Mental Health Chatbot Backend is Running"}

@app.post("/chat")
async def chat_with_ai(request: Request):
    data = await request.json()  # Correct way to read body from Request
    user_input = data.get("message", "")
    ai_response = get_ai_response(user_input)
    return {"response": ai_response}
