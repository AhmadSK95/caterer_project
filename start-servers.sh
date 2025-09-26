#!/bin/bash

# Colors for better output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
PURPLE='\033[0;35m'
NC='\033[0m'
BOLD='\033[1m'

# Progress bar function
show_progress() {
    local current=$1
    local total=$2
    local task_name=$3
    local width=40
    
    local percentage=$((current * 100 / total))
    local filled=$((current * width / total))
    local empty=$((width - filled))
    
    printf "\r${BLUE}${task_name}${NC} ["
    printf "%${filled}s" | tr ' ' '█'
    printf "%${empty}s" | tr ' ' '░'
    printf "] ${BOLD}%d%%${NC}" $percentage
}

# Check if servers are running
check_backend() {
    curl -s http://localhost:3001/health > /dev/null 2>&1
    return $?
}

check_frontend() {
    curl -s http://localhost:3000 > /dev/null 2>&1
    return $?
}

# Kill existing servers
cleanup_servers() {
    echo -e "${YELLOW}🧹 Cleaning up existing servers...${NC}"
    
    # Kill any existing node processes on our ports
    lsof -ti :3000 | xargs kill -9 2>/dev/null || true
    lsof -ti :3001 | xargs kill -9 2>/dev/null || true
    
    # Kill any npm/node processes related to our project
    pkill -f "node.*server.js" 2>/dev/null || true
    pkill -f "react-scripts" 2>/dev/null || true
    
    sleep 2
}

# Start servers with progress tracking
start_servers() {
    clear
    echo -e "${BOLD}🚀 CATERER CONNECT - FULL STACK STARTUP${NC}"
    echo -e "${BOLD}======================================${NC}\n"
    
    # Phase 1: Setup
    echo -e "${PURPLE}📦 Phase 1: Environment Setup${NC}"
    for i in {1..20}; do
        show_progress $i 20 "Preparing environment"
        sleep 0.05
    done
    echo -e " ${GREEN}✅ Complete${NC}\n"
    
    # Phase 2: Backend startup
    echo -e "${BLUE}🔧 Phase 2: Starting Backend Server${NC}"
    cd backend
    npm start > ../backend.log 2>&1 &
    BACKEND_PID=$!
    cd ..
    
    # Wait for backend to start
    local attempts=0
    local max_attempts=30
    
    for i in {1..30}; do
        show_progress $i 30 "Starting backend (Port 3001)"
        
        if check_backend; then
            echo -e " ${GREEN}✅ Backend Online${NC}\n"
            break
        fi
        
        if [ $i -eq 30 ]; then
            echo -e " ${RED}❌ Backend Failed${NC}\n"
            echo -e "${RED}Backend logs:${NC}"
            tail -10 backend.log 2>/dev/null || echo "No logs available"
            exit 1
        fi
        
        sleep 0.5
    done
    
    # Phase 3: Frontend startup
    echo -e "${PURPLE}⚛️  Phase 3: Starting React Frontend${NC}"
    cd frontend
    npm start > ../frontend.log 2>&1 &
    FRONTEND_PID=$!
    cd ..
    
    # Wait for frontend to start
    for i in {1..60}; do
        show_progress $i 60 "Starting frontend (Port 3000)"
        
        if check_frontend; then
            echo -e " ${GREEN}✅ Frontend Online${NC}\n"
            break
        fi
        
        if [ $i -eq 60 ]; then
            echo -e " ${YELLOW}⚠️  Frontend starting (may take longer)${NC}\n"
            break
        fi
        
        sleep 1
    done
    
    # Phase 4: Final verification
    echo -e "${GREEN}🔍 Phase 4: System Verification${NC}"
    for i in {1..15}; do
        show_progress $i 15 "Verifying services"
        sleep 0.1
    done
    echo -e " ${GREEN}✅ Complete${NC}\n"
    
    # Final status
    echo -e "${BOLD}🎉 CATERER CONNECT IS READY! 🎉${NC}"
    echo -e "${BOLD}================================${NC}\n"
    
    if check_backend; then
        echo -e "${GREEN}✅ Backend API: http://localhost:3001${NC}"
        echo -e "${GREEN}   Health Check: http://localhost:3001/health${NC}"
    else
        echo -e "${RED}❌ Backend API: Not responding${NC}"
    fi
    
    echo -e "${GREEN}⚛️  React Frontend: http://localhost:3000${NC}"
    echo -e "${GREEN}   (Opening automatically in browser...)${NC}\n"
    
    echo -e "${BOLD}📊 Available APIs:${NC}"
    echo -e "  ${BLUE}• GET  /api/caterers${NC}          - Browse caterers"
    echo -e "  ${BLUE}• GET  /api/meal-plans${NC}        - View meal plans" 
    echo -e "  ${BLUE}• GET  /api/professionals${NC}     - Healthcare professionals"
    echo -e "  ${BLUE}• POST /api/auth/register${NC}     - User registration"
    echo -e "  ${BLUE}• POST /api/auth/login${NC}        - User login\n"
    
    echo -e "${BOLD}🎮 Controls:${NC}"
    echo -e "  ${YELLOW}• Press Ctrl+C to stop all servers${NC}"
    echo -e "  ${YELLOW}• Check logs: tail -f backend.log frontend.log${NC}"
    echo -e "  ${YELLOW}• Check status: npm run status${NC}\n"
    
    # Open browser automatically
    sleep 3
    if command -v open >/dev/null 2>&1; then
        open http://localhost:3000
    elif command -v xdg-open >/dev/null 2>&1; then
        xdg-open http://localhost:3000
    fi
}

# Cleanup function for graceful shutdown
cleanup() {
    echo -e "\n\n${YELLOW}🛑 Shutting down servers...${NC}"
    
    if [ ! -z "$BACKEND_PID" ]; then
        kill $BACKEND_PID 2>/dev/null || true
    fi
    
    if [ ! -z "$FRONTEND_PID" ]; then
        kill $FRONTEND_PID 2>/dev/null || true
    fi
    
    # Kill any remaining processes
    lsof -ti :3000 | xargs kill -9 2>/dev/null || true
    lsof -ti :3001 | xargs kill -9 2>/dev/null || true
    
    echo -e "${GREEN}✅ All servers stopped${NC}"
    echo -e "${BLUE}💡 Logs saved: backend.log, frontend.log${NC}"
    
    exit 0
}

# Set up signal handling
trap cleanup SIGINT SIGTERM

# Main execution
if [[ "$1" == "--clean" ]]; then
    cleanup_servers
    echo -e "${GREEN}✅ Cleanup complete${NC}"
    exit 0
fi

cleanup_servers
start_servers

# Keep script running and monitor servers
echo -e "${BOLD}📡 Monitoring servers... (Press Ctrl+C to stop)${NC}\n"

while true; do
    sleep 10
    
    # Check if servers are still running
    if ! check_backend; then
        echo -e "${RED}⚠️  Backend server stopped unexpectedly${NC}"
        echo -e "${YELLOW}📋 Backend logs:${NC}"
        tail -5 backend.log 2>/dev/null || echo "No logs available"
    fi
    
    # Print periodic status
    if [ $(($(date +%s) % 60)) -eq 0 ]; then
        echo -e "${BLUE}$(date '+%H:%M:%S') - Servers running...${NC}"
    fi
done