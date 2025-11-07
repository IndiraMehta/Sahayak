# # langchain_helper.py

# from langchain_ollama import ChatOllama
# from langchain_core.messages import HumanMessage, SystemMessage

# def get_ai_response(user_input: str):
#     # Create a chatbot using Ollama (you can also use "llama2" or "gemma")
#     chat = ChatOllama(model="tinyllama")

#     messages = [
#         SystemMessage(content="You are a kind, calm, and empathetic mental health assistant. Be gentle and helpful."),
#         HumanMessage(content=user_input)
#     ]

#     # Get AI response
#     response = chat.invoke(messages)
#     return response.content
# from langchain_ollama import ChatOllama
# from langchain_core.messages import HumanMessage

# def get_ai_response(user_input: str):
#     try:
#         chat = ChatOllama(model="tinyllama")
#         messages = [HumanMessage(content=user_input)]
#         response = chat.invoke(messages)
#         return response.content if response else "I'm here to listen. Could you tell me more?"
#     except Exception as e:
#         print("Error in AI response:", e)
#         return "Sorry, I’m having trouble responding right now."
from langchain_ollama import ChatOllama
from langchain_core.messages import SystemMessage, HumanMessage

def get_ai_response(user_input: str):
    try:
        chat = ChatOllama(model="tinyllama")

        messages = [
            SystemMessage(content=(
                "You are a friendly and empathetic mental health support assistant. "
                "Always reply in a calm, caring, and supportive tone. "
                "Keep answers short (2–3 sentences) but meaningful. "
                "Avoid giving medical advice; focus on emotional understanding."
            )),
            HumanMessage(content=user_input)
        ]

        response = chat.invoke(messages)
        return response.content if response else "I'm here to listen. Could you tell me more?"
    except Exception as e:
        print("Error in AI response:", e)
        return "Sorry, I’m having trouble responding right now."
