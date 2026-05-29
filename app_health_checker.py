import requests

url = "https://opensource-demo.orangehrmlive.com"

try:
    response = requests.get(url)

    if response.status_code == 200:
        print("Application Status: UP")
        print("HTTP Status Code:", response.status_code)
    else:
        print("Application Status: DOWN")
        print("HTTP Status Code:", response.status_code)

except requests.exceptions.RequestException as e:
    print("Application Status: DOWN")
    print("Error:", e)