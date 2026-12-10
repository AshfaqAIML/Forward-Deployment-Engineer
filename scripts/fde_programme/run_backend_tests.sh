#!/usr/bin/env bash
# Run the FDE Academy backend test suite on pglite (chapter A1-C06 round).
set -e
cd /home/z/my-project/download/fde-academy-backend
export FDE_DB=pglite
npm test 2>&1 | tail -20
