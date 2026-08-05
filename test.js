/**
 * Automated Test Suite for Student Registration Page (Jenkins & CI/CD Ready)
 * Execution command: node test.js
 */

const isNode = typeof process !== 'undefined' && process.versions && process.versions.node;

let fs, path, ValidationUtils;
if (isNode) {
  fs = require('fs');
  path = require('path');
  ValidationUtils = require('./script.js');
} else {
  ValidationUtils = window.ValidationUtils;
}

let passedTests = 0;
let failedTests = 0;

function assert(condition, message) {
  if (condition) {
    if (isNode) {
      console.log(`\x1b[32m[PASS]\x1b[0m ${message}`);
    } else {
      console.log(`%c[PASS] ${message}`, 'color: #10b981; font-weight: bold;');
    }
    passedTests++;
  } else {
    if (isNode) {
      console.error(`\x1b[31m[FAIL]\x1b[0m ${message}`);
    } else {
      console.error(`%c[FAIL] ${message}`, 'color: #ef4444; font-weight: bold;');
    }
    failedTests++;
  }
}

function runTests() {
  passedTests = 0;
  failedTests = 0;

  console.log('==================================================');
  console.log('  JENKINS CI/CD TEST SUITE: STUDENT REGISTRATION  ');
  console.log('==================================================\n');

  // Test 1: Student Name Validation
  console.log('--- Unit Test Group 1: Student Name Validation ---');
  assert(ValidationUtils.isValidName('Rahul Sharma') === true, 'Valid name "Rahul Sharma" accepted');
  assert(ValidationUtils.isValidName('A') === false, 'Single character name rejected');
  assert(ValidationUtils.isValidName('John123') === false, 'Name containing numbers rejected');
  assert(ValidationUtils.isValidName('') === false, 'Empty name rejected');

  // Test 2: Email Validation
  console.log('\n--- Unit Test Group 2: Email Validation ---');
  assert(ValidationUtils.isValidEmail('student@example.com') === true, 'Valid email "student@example.com" accepted');
  assert(ValidationUtils.isValidEmail('john.doe@university.edu') === true, 'Valid email "john.doe@university.edu" accepted');
  assert(ValidationUtils.isValidEmail('invalid-email') === false, 'Invalid email format rejected');
  assert(ValidationUtils.isValidEmail('student@com') === false, 'Missing domain TLD rejected');

  // Test 3: Mobile Number Validation
  console.log('\n--- Unit Test Group 3: Mobile Number Validation ---');
  assert(ValidationUtils.isValidMobile('9876543210') === true, 'Valid 10-digit mobile number accepted');
  assert(ValidationUtils.isValidMobile('12345') === false, '5-digit mobile number rejected');
  assert(ValidationUtils.isValidMobile('987654321099') === false, '12-digit mobile number rejected');
  assert(ValidationUtils.isValidMobile('98765abcde') === false, 'Alpha-numeric phone number rejected');

  // Test 4: Branch Selection Validation
  console.log('\n--- Unit Test Group 4: Branch Selection Validation ---');
  assert(ValidationUtils.isValidBranch('Computer Science & Engineering') === true, 'Valid branch selected');
  assert(ValidationUtils.isValidBranch('') === false, 'Empty branch string rejected');

  // Test 5: Registration Number Validation
  console.log('\n--- Unit Test Group 5: Registration Number Validation ---');
  assert(ValidationUtils.isValidRegNumber('REG20261001') === true, 'Valid registration number "REG20261001" accepted');
  assert(ValidationUtils.isValidRegNumber('ABC') === false, 'Short registration number under 4 chars rejected');
  assert(ValidationUtils.isValidRegNumber('REG-2026!') === false, 'Registration number with special characters rejected');

  // Test 6: Password Validation & Strength Meter
  console.log('\n--- Unit Test Group 6: Password & Strength Meter ---');
  assert(ValidationUtils.isValidPassword('Pass123') === true, 'Valid password "Pass123" accepted');
  assert(ValidationUtils.isValidPassword('12345') === false, 'Short numeric password rejected');
  assert(ValidationUtils.isValidPassword('abcdef') === false, 'Password lacking numbers rejectedhello');

  const weakStrength = ValidationUtils.calculatePasswordStrength('abc');
  assert(weakStrength.text === 'Weak' || weakStrength.text === 'Empty', 'Weak password strength calculated correctly');

  const strongStrength = ValidationUtils.calculatePasswordStrength('StrongPass123!');
  assert(strongStrength.text === 'Strong', 'Strong password strength calculated correctly');

  // Test 7: Integrity of students.json database file
  if (isNode && fs && path) {
    console.log('\n--- Unit Test Group 7: students.json Data Integrity ---');
    const jsonPath = path.join(__dirname, 'students.json');
    assert(fs.existsSync(jsonPath), 'students.json file exists on disk');

    if (fs.existsSync(jsonPath)) {
      try {
        const rawData = fs.readFileSync(jsonPath, 'utf8');
        const students = JSON.parse(rawData);
        assert(Array.isArray(students), 'students.json contains a valid JSON array');
        assert(students.length > 0, 'students.json contains sample student records');

        const sample = students[0];
        assert(sample.hasOwnProperty('studentName'), 'Sample record contains "studentName"');
        assert(sample.hasOwnProperty('email'), 'Sample record contains "email"');
        assert(sample.hasOwnProperty('mobileNumber'), 'Sample record contains "mobileNumber"');
        assert(sample.hasOwnProperty('branch'), 'Sample record contains "branch"');
        assert(sample.hasOwnProperty('regNumber'), 'Sample record contains "regNumber"');
      } catch (err) {
        assert(false, `Failed to parse students.json: ${err.message}`);
      }
    }
  }

  // Summary
  console.log('\n==================================================');
  console.log(`  BUILD RESULT: ${passedTests} PASSED, ${failedTests} FAILED`);
  console.log('==================================================\n');

  if (isNode) {
    if (failedTests > 0) {
      process.exit(1); // Fails the Jenkins build step
    } else {
      process.exit(0); // Passes the Jenkins build step
    }
  }
}

if (isNode) {
  runTests();
} else if (typeof window !== 'undefined') {
  window.runTests = runTests;
}
