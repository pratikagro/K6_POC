# K6 Performance Testing

This project is designed for performance testing using K6. It includes various test scenarios to evaluate the performance of web applications, focusing on API endpoints, load testing, and smoke testing.

## Project Structure

```
k6-performance-testing
├── src
│   ├── tests
│   │   ├── api.test.js       # Performance tests for API endpoints
│   │   ├── load.test.js      # Load testing scenarios
│   │   └── smoke.test.js     # Basic smoke tests
│   ├── scripts
│   │   └── setup.js          # Setup script for the testing environment
│   └── utils
│       └── helpers.js        # Utility functions for tests
├── config
│   ├── options.js            # Testing options and parameters
│   └── thresholds.js         # Performance thresholds for tests
├── results
│   └── .gitkeep              # Keeps the results directory tracked by Git
├── k6.yaml                   # K6 configuration file
├── package.json              # NPM configuration file
└── README.md                 # Project documentation
```

## Setup Instructions

1. **Clone the repository**:
   ```
   git clone <repository-url>
   cd k6-performance-testing
   ```

2. **Install dependencies**:
   ```
   npm install
   ```

3. **Run tests**:
   - To execute the API tests:
     ```
     k6 run src/tests/api.test.js
     ```
   - To execute the load tests:
     ```
     k6 run src/tests/load.test.js
     ```
   - To execute the smoke tests:
     ```
     k6 run src/tests/smoke.test.js
     ```

## Usage

- Modify the test scripts in the `src/tests` directory to customize the scenarios as per your requirements.
- Adjust the testing options in `config/options.js` to change the number of virtual users, duration, and other parameters.
- Set performance thresholds in `config/thresholds.js` to define acceptable performance metrics.

## Contributing

Feel free to submit issues or pull requests to improve the project. Your contributions are welcome!