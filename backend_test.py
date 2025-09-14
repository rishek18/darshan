#!/usr/bin/env python3
"""
Focus Maze Backend API Testing Script
Tests Supabase integration and all API endpoints
"""

import requests
import json
import os
import sys
from typing import Dict, Any, Optional

# Get base URL from environment
BASE_URL = os.getenv('NEXT_PUBLIC_BASE_URL', 'https://zenpath-4.preview.emergentagent.com')
API_BASE = f"{BASE_URL}/api"

class FocusMazeAPITester:
    def __init__(self):
        self.base_url = API_BASE
        self.test_results = []
        self.session = requests.Session()
        self.session.headers.update({
            'Content-Type': 'application/json',
            'User-Agent': 'FocusMaze-API-Tester/1.0'
        })

    def log_test(self, test_name: str, success: bool, message: str, response_data: Optional[Dict] = None):
        """Log test results"""
        result = {
            'test': test_name,
            'success': success,
            'message': message,
            'response_data': response_data
        }
        self.test_results.append(result)
        status = "✅ PASS" if success else "❌ FAIL"
        print(f"{status} {test_name}: {message}")
        if response_data and not success:
            print(f"   Response: {json.dumps(response_data, indent=2)}")

    def test_api_root(self) -> bool:
        """Test the root API endpoint"""
        try:
            response = self.session.get(f"{self.base_url}/")
            
            if response.status_code == 200:
                data = response.json()
                if data.get('message') == 'Focus Maze API':
                    self.log_test("API Root Endpoint", True, "Root endpoint working correctly", data)
                    return True
                else:
                    self.log_test("API Root Endpoint", False, f"Unexpected response: {data}", data)
                    return False
            else:
                self.log_test("API Root Endpoint", False, f"HTTP {response.status_code}: {response.text}")
                return False
                
        except Exception as e:
            self.log_test("API Root Endpoint", False, f"Connection error: {str(e)}")
            return False

    def test_maze_endpoint(self, level: int = 1) -> bool:
        """Test the maze endpoint for a specific level"""
        try:
            response = self.session.get(f"{self.base_url}/game/maze/{level}")
            
            if response.status_code == 200:
                data = response.json()
                # Check if maze data has required fields
                required_fields = ['id', 'level_number', 'maze_data']
                missing_fields = [field for field in required_fields if field not in data]
                
                if not missing_fields:
                    # Validate maze data structure
                    maze_data = data.get('maze_data')
                    if isinstance(maze_data, list) and len(maze_data) > 0:
                        self.log_test(f"Maze Level {level} Endpoint", True, 
                                    f"Maze data retrieved successfully for level {level}", 
                                    {'level': data.get('level_number'), 'maze_size': len(maze_data)})
                        return True
                    else:
                        self.log_test(f"Maze Level {level} Endpoint", False, 
                                    "Invalid maze data structure", data)
                        return False
                else:
                    self.log_test(f"Maze Level {level} Endpoint", False, 
                                f"Missing required fields: {missing_fields}", data)
                    return False
                    
            elif response.status_code == 404:
                try:
                    error_data = response.json()
                    self.log_test(f"Maze Level {level} Endpoint", False, 
                                f"Maze level {level} not found in database", error_data)
                except:
                    self.log_test(f"Maze Level {level} Endpoint", False, 
                                f"Maze level {level} not found - {response.text}")
                return False
            else:
                self.log_test(f"Maze Level {level} Endpoint", False, 
                            f"HTTP {response.status_code}: {response.text}")
                return False
                
        except Exception as e:
            self.log_test(f"Maze Level {level} Endpoint", False, f"Connection error: {str(e)}")
            return False

    def test_rewards_endpoint(self) -> bool:
        """Test the rewards endpoint"""
        try:
            response = self.session.get(f"{self.base_url}/rewards")
            
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, list):
                    if len(data) > 0:
                        # Check structure of first reward
                        first_reward = data[0]
                        required_fields = ['id', 'unlocks_at_level', 'type', 'content']
                        missing_fields = [field for field in required_fields if field not in first_reward]
                        
                        if not missing_fields:
                            self.log_test("Rewards Endpoint", True, 
                                        f"Retrieved {len(data)} rewards successfully", 
                                        {'count': len(data), 'sample': first_reward})
                            return True
                        else:
                            self.log_test("Rewards Endpoint", False, 
                                        f"Missing required fields in rewards: {missing_fields}", 
                                        first_reward)
                            return False
                    else:
                        self.log_test("Rewards Endpoint", False, 
                                    "No rewards found in database", data)
                        return False
                else:
                    self.log_test("Rewards Endpoint", False, 
                                "Expected array response", data)
                    return False
                    
            elif response.status_code == 500:
                try:
                    error_data = response.json()
                    self.log_test("Rewards Endpoint", False, 
                                "Database error - rewards table may not exist", error_data)
                except:
                    self.log_test("Rewards Endpoint", False, 
                                f"Server error: {response.text}")
                return False
            else:
                self.log_test("Rewards Endpoint", False, 
                            f"HTTP {response.status_code}: {response.text}")
                return False
                
        except Exception as e:
            self.log_test("Rewards Endpoint", False, f"Connection error: {str(e)}")
            return False

    def test_podcasts_endpoint(self) -> bool:
        """Test the podcasts endpoint"""
        try:
            response = self.session.get(f"{self.base_url}/podcasts")
            
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, list):
                    if len(data) > 0:
                        # Check structure of first podcast
                        first_podcast = data[0]
                        required_fields = ['id', 'title', 'youtube_url']
                        missing_fields = [field for field in required_fields if field not in first_podcast]
                        
                        if not missing_fields:
                            self.log_test("Podcasts Endpoint", True, 
                                        f"Retrieved {len(data)} podcasts successfully", 
                                        {'count': len(data), 'sample': {'title': first_podcast.get('title')}})
                            return True
                        else:
                            self.log_test("Podcasts Endpoint", False, 
                                        f"Missing required fields in podcasts: {missing_fields}", 
                                        first_podcast)
                            return False
                    else:
                        self.log_test("Podcasts Endpoint", False, 
                                    "No podcasts found in database", data)
                        return False
                else:
                    self.log_test("Podcasts Endpoint", False, 
                                "Expected array response", data)
                    return False
                    
            elif response.status_code == 500:
                try:
                    error_data = response.json()
                    self.log_test("Podcasts Endpoint", False, 
                                "Database error - podcasts table may not exist", error_data)
                except:
                    self.log_test("Podcasts Endpoint", False, 
                                f"Server error: {response.text}")
                return False
            else:
                self.log_test("Podcasts Endpoint", False, 
                            f"HTTP {response.status_code}: {response.text}")
                return False
                
        except Exception as e:
            self.log_test("Podcasts Endpoint", False, f"Connection error: {str(e)}")
            return False

    def test_supabase_connection(self) -> bool:
        """Test Supabase connection by trying to access any endpoint"""
        print("\n🔍 Testing Supabase Database Connection...")
        
        # Try to access rewards endpoint to test database connection
        try:
            response = self.session.get(f"{self.base_url}/rewards")
            
            if response.status_code == 200:
                self.log_test("Supabase Connection", True, "Database connection successful")
                return True
            elif response.status_code == 500:
                try:
                    error_data = response.json()
                    error_msg = error_data.get('error', 'Unknown database error')
                    if 'relation' in error_msg and 'does not exist' in error_msg:
                        self.log_test("Supabase Connection", False, 
                                    "Database connected but tables don't exist", error_data)
                    else:
                        self.log_test("Supabase Connection", False, 
                                    f"Database error: {error_msg}", error_data)
                except:
                    self.log_test("Supabase Connection", False, 
                                f"Database connection failed: {response.text}")
                return False
            else:
                self.log_test("Supabase Connection", False, 
                            f"Unexpected response: HTTP {response.status_code}")
                return False
                
        except Exception as e:
            self.log_test("Supabase Connection", False, f"Connection error: {str(e)}")
            return False

    def run_all_tests(self):
        """Run all API tests"""
        print("🚀 Starting Focus Maze Backend API Tests")
        print(f"📍 Testing API at: {self.base_url}")
        print("=" * 60)
        
        # Test 1: API Root
        print("\n1️⃣ Testing API Root Endpoint...")
        root_success = self.test_api_root()
        
        # Test 2: Supabase Connection
        print("\n2️⃣ Testing Supabase Database Connection...")
        db_success = self.test_supabase_connection()
        
        # Test 3: Maze Endpoint
        print("\n3️⃣ Testing Maze Endpoint...")
        maze_success = self.test_maze_endpoint(1)
        
        # Test 4: Rewards Endpoint
        print("\n4️⃣ Testing Rewards Endpoint...")
        rewards_success = self.test_rewards_endpoint()
        
        # Test 5: Podcasts Endpoint
        print("\n5️⃣ Testing Podcasts Endpoint...")
        podcasts_success = self.test_podcasts_endpoint()
        
        # Summary
        print("\n" + "=" * 60)
        print("📊 TEST SUMMARY")
        print("=" * 60)
        
        total_tests = len(self.test_results)
        passed_tests = sum(1 for result in self.test_results if result['success'])
        failed_tests = total_tests - passed_tests
        
        print(f"Total Tests: {total_tests}")
        print(f"✅ Passed: {passed_tests}")
        print(f"❌ Failed: {failed_tests}")
        print(f"Success Rate: {(passed_tests/total_tests)*100:.1f}%")
        
        # Detailed results
        print("\n📋 DETAILED RESULTS:")
        for result in self.test_results:
            status = "✅" if result['success'] else "❌"
            print(f"{status} {result['test']}: {result['message']}")
        
        # Database setup recommendations
        if not db_success or not rewards_success or not podcasts_success or not maze_success:
            print("\n⚠️  DATABASE SETUP REQUIRED:")
            print("Some tests failed due to missing database tables.")
            print("Please run the SQL commands from README.md in your Supabase SQL editor:")
            print("1. Create tables: mazes, rewards, podcasts")
            print("2. Insert seed data for all tables")
            print("3. Re-run tests after database setup")
        
        return passed_tests == total_tests

if __name__ == "__main__":
    tester = FocusMazeAPITester()
    success = tester.run_all_tests()
    sys.exit(0 if success else 1)