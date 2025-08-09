@echo off
echo WhatsApp Follow-up Workflow Simulation with OpenAI Integration
echo =========================================================
echo.

echo 1. Running workflow simulation...
node whatsapp_workflow_simulation.js
echo.
echo Workflow simulation completed!
echo.

echo 2. Running OpenAI lead conversion analysis...
node openai_lead_conversion.js
echo.
echo OpenAI analysis completed!
echo.

echo 3. Opening dashboard...
start "" dashboard.html
echo.

echo All done! You can now explore the WhatsApp follow-up workflow system with OpenAI integration.
echo The dashboard now includes AI insights for lead conversion.
echo.

pause