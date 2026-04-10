import requests
import json

BASE_URL = "http://127.0.0.1:8000"

def test_signup():
    url = f"{BASE_URL}/auth/signup"
    payload = {
        "username": "testuser",
        "email": "testuser@example.com",
        "phone_number": "1234567890",
        "password": "testpassword",
        "role": "student"
    }
    response = requests.post(url, json=payload)
    print(f"Signup Response ({response.status_code}): {response.json()}")
    return response.status_code

def test_login():
    url = f"{BASE_URL}/auth/login"
    payload = {
        "email": "testuser@example.com",
        "password": "testpassword"
    }
    response = requests.post(url, json=payload)
    print(f"Login Response ({response.status_code}): {response.json()}")
    if response.status_code == 200:
        return response.json().get("access_token")
    return None

def test_protected_route(token):
    url = f"{BASE_URL}/task/"
    headers = {"Authorization": f"Bearer {token}"}
    response = requests.post(url, params={"task_name": "Test Task"}, headers=headers)
    print(f"Protected Route Response ({response.status_code}): {response.json()}")

if __name__ == "__main__":
    try:
        # We assume the server is running on 8000
        # If it fails, we know there's a problem
        signup_status = test_signup()
        token = test_login()
        if token:
            test_protected_route(token)
    except Exception as e:
        print(f"Error connecting to server: {e}")
