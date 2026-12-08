from dotenv import load_dotenv
from openai import OpenAI
from anthropic import Anthropic

load_dotenv()

print("Frondio AI Lab - Python started!")
print("OpenAI SDK:", OpenAI.__module__)
print("Anthropic SDK:", Anthropic.__module__)