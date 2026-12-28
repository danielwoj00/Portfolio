# Public practice sites: known defect detection

## Application Overview

Read-only catalog and intentionally broken practice exercises. Compare expected user-facing behavior with actual behavior without modifying shared data.

## Test Scenarios

### 1. Expand Testing exercises

**Seed:** `seed.spec.ts`

#### 1.1. Broken images exercise exposes image load failures

**File:** `tests/refined/multi-environment.spec.ts`

**Steps:**
  1. Open the Broken Images exercise and inspect the three example images.
    - expect: Images advertised to users should load successfully.
    - expect: Identify the source and natural width of each image.

#### 1.2. JavaScript error exercise emits a page error

**File:** `tests/refined/multi-environment.spec.ts`

**Steps:**
  1. Observe page errors while opening the JavaScript Error exercise.
    - expect: The page should load without uncaught JavaScript errors.

### 2. Sauce Demo account comparison

**Seed:** `seed.spec.ts`

#### 2.1. Problem account catalog images differ from the standard account

**File:** `tests/refined/multi-environment.spec.ts`

**Steps:**
  1. Log in with the public standard demo account and record catalog product names and images.
    - expect: Each product has its corresponding image.
  2. In a separate browser context, log in with the public problem demo account and compare the same products.
    - expect: The same products should display the same images across accounts.

### 3. The Internet exercise

**Seed:** `seed.spec.ts`

#### 3.1. JavaScript error exercise emits a page error

**File:** `tests/refined/public-bug-sites.spec.ts`

**Steps:**
  1. Observe page errors while opening the JavaScript Error exercise.
    - expect: The page should load without uncaught JavaScript errors.

This last scenario was added after the planner MCP saved the initial plan.
