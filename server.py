#!/usr/bin/env python3
"""
Simple HTTP server to run the ASI Manufacturing Analysis Dashboard
"""

import http.server
import socketserver
import webbrowser
import os
import sys
from pathlib import Path

def start_server(port=8000):
    """Start a simple HTTP server to serve the dashboard"""
    
    # Change to the directory containing the HTML files
    script_dir = Path(__file__).parent
    os.chdir(script_dir)
    
    # Check if required files exist
    required_files = ['index.html', 'script.js']
    missing_files = [f for f in required_files if not Path(f).exists()]
    
    if missing_files:
        print(f"Error: Missing required files: {missing_files}")
        return False
    
    # Create server
    handler = http.server.SimpleHTTPRequestHandler
    
    try:
        with socketserver.TCPServer(("", port), handler) as httpd:
            print(f"🚀 ASI Manufacturing Analysis Dashboard")
            print(f"📊 Server running at: http://localhost:{port}")
            print(f"🌐 Opening browser...")
            print(f"📁 Serving files from: {script_dir}")
            print(f"⏹️  Press Ctrl+C to stop the server")
            print("=" * 60)
            
            # Open browser
            webbrowser.open(f'http://localhost:{port}')
            
            # Start server
            httpd.serve_forever()
            
    except KeyboardInterrupt:
        print(f"\n🛑 Server stopped by user")
        return True
    except OSError as e:
        if e.errno == 48:  # Address already in use
            print(f"❌ Port {port} is already in use. Trying port {port + 1}...")
            return start_server(port + 1)
        else:
            print(f"❌ Error starting server: {e}")
            return False

if __name__ == "__main__":
    print("ASI Manufacturing Analysis - Interactive Dashboard")
    print("=" * 50)
    
    # Check Python version
    if sys.version_info < (3, 6):
        print("❌ Python 3.6 or higher is required")
        sys.exit(1)
    
    # Start server
    success = start_server()
    
    if not success:
        print("❌ Failed to start server")
        sys.exit(1)
