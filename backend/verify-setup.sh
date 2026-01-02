#!/bin/bash

echo "========================================="
echo "Backend Setup Verification Script"
echo "========================================="
echo ""

# Color codes
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

ERRORS=0

# Check if PostgreSQL is running
echo "1. Checking PostgreSQL..."
if sudo service postgresql status > /dev/null 2>&1; then
    echo -e "${GREEN}✓${NC} PostgreSQL is running"
else
    echo -e "${RED}✗${NC} PostgreSQL is not running"
    ERRORS=$((ERRORS + 1))
fi

# Check if database exists
echo "2. Checking database..."
if sudo -u postgres psql -lqt | cut -d \| -f 1 | grep -qw cod_cart_affiliate; then
    echo -e "${GREEN}✓${NC} Database 'cod_cart_affiliate' exists"
else
    echo -e "${RED}✗${NC} Database 'cod_cart_affiliate' does not exist"
    ERRORS=$((ERRORS + 1))
fi

# Check if tables exist
echo "3. Checking database tables..."
TABLE_COUNT=$(sudo -u postgres psql -d cod_cart_affiliate -t -c "SELECT COUNT(*) FROM information_schema.tables WHERE table_schema = 'public';" | xargs)
if [ "$TABLE_COUNT" -eq "4" ]; then
    echo -e "${GREEN}✓${NC} All 4 tables created (products, generated_content, affiliate_links, processing_logs)"
else
    echo -e "${RED}✗${NC} Expected 4 tables, found $TABLE_COUNT"
    ERRORS=$((ERRORS + 1))
fi

# Check if TypeScript files exist
echo "4. Checking source files..."
TS_COUNT=$(find src -name "*.ts" | wc -l)
if [ "$TS_COUNT" -ge "15" ]; then
    echo -e "${GREEN}✓${NC} Found $TS_COUNT TypeScript source files"
else
    echo -e "${YELLOW}⚠${NC} Found only $TS_COUNT TypeScript files (expected at least 15)"
fi

# Check if dependencies are installed
echo "5. Checking dependencies..."
if [ -d "node_modules" ] && [ -f "package-lock.json" ]; then
    echo -e "${GREEN}✓${NC} Dependencies installed"
else
    echo -e "${RED}✗${NC} Dependencies not installed"
    ERRORS=$((ERRORS + 1))
fi

# Check if .env exists
echo "6. Checking environment configuration..."
if [ -f ".env" ]; then
    echo -e "${GREEN}✓${NC} .env file exists"
else
    echo -e "${RED}✗${NC} .env file missing"
    ERRORS=$((ERRORS + 1))
fi

# Check if TypeScript compiles
echo "7. Checking TypeScript compilation..."
if [ -d "dist" ] && [ -f "dist/index.js" ]; then
    echo -e "${GREEN}✓${NC} TypeScript compiled successfully"
else
    echo -e "${YELLOW}⚠${NC} TypeScript not compiled yet (run 'npm run build')"
fi

# Check directory structure
echo "8. Checking directory structure..."
REQUIRED_DIRS=("src/config" "src/models" "src/routes" "src/services" "src/utils" "src/middleware" "src/migrations")
MISSING_DIRS=0
for dir in "${REQUIRED_DIRS[@]}"; do
    if [ ! -d "$dir" ]; then
        echo -e "${RED}✗${NC} Missing directory: $dir"
        MISSING_DIRS=$((MISSING_DIRS + 1))
    fi
done
if [ "$MISSING_DIRS" -eq "0" ]; then
    echo -e "${GREEN}✓${NC} All required directories exist"
else
    ERRORS=$((ERRORS + 1))
fi

echo ""
echo "========================================="
if [ "$ERRORS" -eq "0" ]; then
    echo -e "${GREEN}✓ Setup verification PASSED!${NC}"
    echo ""
    echo "You can now start the server with:"
    echo "  npm run dev"
    echo ""
    echo "Test the endpoints with:"
    echo "  curl http://localhost:5000/health"
    echo "  curl http://localhost:5000/api/status"
    exit 0
else
    echo -e "${RED}✗ Setup verification FAILED with $ERRORS errors${NC}"
    echo "Please review the errors above and fix them."
    exit 1
fi
