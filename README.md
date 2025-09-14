# Tinybench Heap Memory Issue Reproduction

This package reproduces a heap memory issue when using `tinybench` with `jsdom` and `happy-dom`.

## Findings

- The memory leak occurs when both `jsdom` and `happy-dom` are used in the same benchmark suite with `tinybench`.

## Steps to Reproduce

1. Install dependencies:

    ```sh
    npm install
    ```

2. Run the benchmark with a hard-coded heap size of 2GB or smaller:

    ```sh
    NODE_OPTIONS="--max-old-space-size=2048" npm start
    ```

## Expected Behavior

The benchmark should run without crashing.

## Actual Behavior

The benchmark crashes with a `FATAL ERROR: Reached heap limit Allocation failed - JavaScript heap out of memory` error.

This seems to be due to heap accumulating across iterations. The error doesn't occur when a smaller number of iterations is used.
