# Survival Bunker Port Scanner

A whimsical yet functional containerized utility designed to scan local subnet ports and detect rogue transmissions or anomaly signals in your underground survival bunker.

## Features
- Fast TCP socket scanning across standard survivor ports
- Generates JSON diagnostic reports
- Fully containerized with Docker for rapid deployment in emergency bunker environments

## Usage
Build and run the container:
```bash
docker build -t bunker-scanner .
docker run --rm bunker-scanner --host 127.0.0.1 --ports 22,80,443,8080
```
