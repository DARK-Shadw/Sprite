#!/usr/bin/env python3
"""
Quick API test script to verify the backend is working correctly.
Run this after starting the backend server.
"""

import requests
import json
import sys

BASE_URL = "http://localhost:8000"

def test_health():
    """Test health endpoint"""
    print("🏥 Testing health endpoint...")
    try:
        response = requests.get(f"{BASE_URL}/health")
        assert response.status_code == 200
        data = response.json()
        assert data["status"] == "ok"
        print(f"✅ Health check passed: {data}")
        return True
    except Exception as e:
        print(f"❌ Health check failed: {e}")
        return False

def test_create_sprite():
    """Test sprite creation"""
    print("\n🎨 Testing sprite creation...")
    try:
        response = requests.post(
            f"{BASE_URL}/sprite/create",
            json={"size": 16, "fill_color": "#FFFFFF"}
        )
        assert response.status_code == 200
        data = response.json()
        assert "sprite_id" in data
        assert data["size"] == 16
        print(f"✅ Sprite created: ID={data['sprite_id']}, Size={data['size']}x{data['size']}")
        return data["sprite_id"]
    except Exception as e:
        print(f"❌ Sprite creation failed: {e}")
        return None

def test_update_pixels(sprite_id):
    """Test pixel updates"""
    print("\n✏️ Testing pixel updates...")
    try:
        response = requests.put(
            f"{BASE_URL}/sprite/{sprite_id}/pixels",
            json={
                "changes": [
                    {"x": 0, "y": 0, "color": "#FF0000"},
                    {"x": 1, "y": 0, "color": "#00FF00"},
                    {"x": 2, "y": 0, "color": "#0000FF"}
                ]
            }
        )
        assert response.status_code == 200
        data = response.json()
        assert data["pixels_changed"] == 3
        print(f"✅ Pixels updated: {data['pixels_changed']} changes")
        return True
    except Exception as e:
        print(f"❌ Pixel update failed: {e}")
        return False

def test_render_sprite(sprite_id):
    """Test sprite rendering"""
    print("\n🖼️ Testing sprite rendering...")
    try:
        response = requests.get(
            f"{BASE_URL}/sprite/{sprite_id}/render?format=base64&scale=1"
        )
        assert response.status_code == 200
        data = response.json()
        assert "image_data" in data
        assert len(data["image_data"]) > 0
        print(f"✅ Sprite rendered: {len(data['image_data'])} bytes (base64)")
        return True
    except Exception as e:
        print(f"❌ Sprite rendering failed: {e}")
        return False

def test_undo_redo(sprite_id):
    """Test undo/redo functionality"""
    print("\n↩️ Testing undo/redo...")
    try:
        # Test undo
        response = requests.post(f"{BASE_URL}/sprite/{sprite_id}/undo")
        assert response.status_code == 200
        data = response.json()
        assert data["can_redo"] == True
        print(f"✅ Undo successful")

        # Test redo
        response = requests.post(f"{BASE_URL}/sprite/{sprite_id}/redo")
        assert response.status_code == 200
        data = response.json()
        assert data["can_undo"] == True
        print(f"✅ Redo successful")
        return True
    except Exception as e:
        print(f"❌ Undo/redo failed: {e}")
        return False

def test_palettes():
    """Test palette endpoints"""
    print("\n🎨 Testing color palettes...")
    try:
        response = requests.get(f"{BASE_URL}/palette/presets/all")
        assert response.status_code == 200
        data = response.json()
        assert "palettes" in data
        assert len(data["palettes"]) > 0
        print(f"✅ Palettes loaded: {len(data['palettes'])} presets available")
        for palette in data["palettes"][:3]:
            print(f"   - {palette['name']}: {len(palette['colors'])} colors")
        return True
    except Exception as e:
        print(f"❌ Palette test failed: {e}")
        return False

def test_history_timeline(sprite_id):
    """Test history timeline"""
    print("\n📜 Testing history timeline...")
    try:
        response = requests.get(f"{BASE_URL}/sprite/{sprite_id}/history")
        assert response.status_code == 200
        data = response.json()
        assert "history" in data
        print(f"✅ History timeline loaded: {len(data['history'])} entries")
        return True
    except Exception as e:
        print(f"❌ History timeline failed: {e}")
        return False

def main():
    print("🚀 Starting Pixel Art Sprite Editor API Tests\n")
    print("=" * 60)

    tests_passed = 0
    tests_total = 7

    # Run tests
    if test_health():
        tests_passed += 1

    sprite_id = test_create_sprite()
    if sprite_id:
        tests_passed += 1

        if test_update_pixels(sprite_id):
            tests_passed += 1

        if test_render_sprite(sprite_id):
            tests_passed += 1

        if test_undo_redo(sprite_id):
            tests_passed += 1

        if test_history_timeline(sprite_id):
            tests_passed += 1

    if test_palettes():
        tests_passed += 1

    # Summary
    print("\n" + "=" * 60)
    print(f"\n📊 Test Results: {tests_passed}/{tests_total} passed")

    if tests_passed == tests_total:
        print("✅ All tests passed! Backend is working correctly.")
        sys.exit(0)
    else:
        print(f"❌ {tests_total - tests_passed} tests failed.")
        sys.exit(1)

if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        print("\n\n⚠️ Tests interrupted by user.")
        sys.exit(1)
    except requests.exceptions.ConnectionError:
        print("\n❌ Could not connect to backend server.")
        print("Make sure the server is running at http://localhost:8000")
        sys.exit(1)
