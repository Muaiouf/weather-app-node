# Weather CLI (Node.js)

A command-line app that returns the current temperature, longitude, and latitude for any country or city, using WeatherAPI.

## Features

- Get live weather data by country or city name
- Reads input from the terminal
- Error handling for network problems and invalid locations

## Tech Stack

Node.js, request, WeatherAPI

## Installation

```bash
git clone https://github.com/Muaiouf/weather-app-node.git
cd weather-app-node
npm install
```

## Usage

```bash
node app.js Egypt
node app.js London
```

## What I Learned

- Calling a REST API with the request package
- Using callbacks and handling errors
- Reading terminal input with process.argv
