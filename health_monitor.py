import psutil

CPU_THRESHOLD = 80
MEMORY_THRESHOLD = 80
DISK_THRESHOLD = 80

cpu = psutil.cpu_percent(interval=1)
memory = psutil.virtual_memory().percent
disk = psutil.disk_usage('/').percent

print("===== SYSTEM HEALTH REPORT =====")
print(f"CPU Usage: {cpu}%")
print(f"Memory Usage: {memory}%")
print(f"Disk Usage: {disk}%")

if cpu > CPU_THRESHOLD:
    print("ALERT: High CPU Usage!")

if memory > MEMORY_THRESHOLD:
    print("ALERT: High Memory Usage!")

if disk > DISK_THRESHOLD:
    print("ALERT: Low Disk Space!")

print("Running Processes:")

print("\nTop Running Processes:")

count = 0

for process in psutil.process_iter(['pid', 'name']):
    print(process.info)
    count += 1

    if count == 10:
        break