# WhatsApp Lead Follow-up Workflow with OpenAI Integration

This project implements an automated workflow for following up with unregistered leads and unclosed inquiries from WhatsApp conversations, enhanced with OpenAI's AI capabilities for lead conversion analysis. The system helps sales and support teams identify, analyze, and engage with potential customers who have shown interest but haven't completed registration or have unresolved questions.

## Overview

The workflow runs weekly (every Monday at 6 AM) and performs the following steps:

1. Fetches recent WhatsApp messages from the 360dialog API
2. Extracts phone numbers and conversation content
3. Uses AI to classify conversations based on:
   - Registration status (Registered/Not Registered)
   - Inquiry status (Closed/Unclosed Inquiry)
4. Analyzes conversations with OpenAI to determine:
   - Conversion potential score
   - Personalized follow-up strategies
   - Key topics and interests
   - Objections and concerns
5. Takes automated actions for unregistered leads with unclosed inquiries:
   - Records them in a Google Sheet
   - Sends email alerts to the support team
   - Creates calendar reminders for follow-up
   - Sends AI-generated personalized WhatsApp follow-up messages
   - Logs all activities for tracking
6. Provides AI insights in the dashboard for lead conversion optimization

## Files in this Project

- `whatsapp_followup_workflow.json`: The n8n workflow definition file that can be imported into n8n
- `whatsapp_workflow_simulation.js`: A JavaScript simulation that demonstrates how the workflow operates
- `openai_integration.js`: Module for integrating with OpenAI's API for conversation analysis
- `openai_lead_conversion.js`: Script for analyzing lead conversations and generating conversion insights
- `dashboard.html`: Interactive dashboard with AI insights for lead conversion
- `whatsapp_message_templates.json`: Templates for WhatsApp follow-up messages
- `run.bat`: Script to run the workflow simulation, OpenAI analysis, and open the dashboard

## Prerequisites

To implement this workflow, you'll need:

1. An n8n instance (self-hosted or cloud)
2. A 360dialog WhatsApp Business API account
3. API credentials for 360dialog
4. An OpenAI API key with access to GPT-4 or similar model
5. A Google Sheets account (for storing lead data)
6. Email sending capabilities
7. Microsoft Outlook or compatible calendar
8. Node.js for running the simulation and OpenAI integration scripts

## Setup Instructions

1. **Import the Workflow**
   - Open your n8n instance
   - Go to Workflows → Import from File
   - Select the `whatsapp_followup_workflow.json` file

2. **Configure Credentials**
   - Set up the following credentials in n8n:
     - 360dialog API key
     - OpenAI API key
     - Google Sheets access
     - Email sending credentials
     - Microsoft Outlook calendar access

3. **Configure OpenAI Integration**
   - Open the `openai_integration.js` file
   - Replace `YOUR_OPENAI_API_KEY` with your actual OpenAI API key
   - Adjust model parameters if needed (temperature, max tokens, etc.)

4. **Customize the Workflow**
   - Update the Google Sheet ID in the "Create_Excel_Report_Unregistered" node
   - Modify email addresses in the "Send_Email_Unclosed_Inquiries" node
   - Adjust the WhatsApp follow-up message template if needed
   - Customize the AI analysis parameters in the OpenAI integration nodes

5. **Activate the Workflow**
   - Enable the workflow in n8n to start the automated process

## Simulation

The project includes simulation scripts to demonstrate how the workflow processes WhatsApp conversations and performs OpenAI analysis:

### WhatsApp Workflow Simulation

The `whatsapp_workflow_simulation.js` file simulates how the workflow processes WhatsApp conversations. It includes mock data for three different conversation scenarios:

1. Unregistered user with an unclosed inquiry (requires follow-up)
2. Registered user with a closed inquiry (no action needed)
3. Unregistered user with a closed inquiry (partial action needed)

### OpenAI Lead Conversion Analysis

The `openai_lead_conversion.js` file demonstrates how OpenAI analyzes conversations to generate lead conversion insights:

1. Analyzes each conversation for conversion potential
2. Identifies key topics, interests, and objections
3. Generates personalized follow-up strategies
4. Provides dashboard insights for conversion optimization

### Running the Complete Simulation

To run the complete simulation including both workflow processing and OpenAI analysis:

```bash
run.bat
```

This will:
1. Run the WhatsApp workflow simulation
2. Perform the OpenAI lead conversion analysis
3. Open the dashboard with AI insights

The simulation will output detailed logs showing how each conversation is processed and analyzed.

## Customization Options

### Adjusting the Schedule

To change when the workflow runs, modify the "Trigger" node in n8n:

1. Open the workflow in n8n
2. Click on the "Trigger" node
3. Adjust the schedule settings (day, time, frequency)

### Modifying AI Prompts and Analysis

The workflow uses GPT-4 for conversation classification and analysis. You can adjust the prompts and parameters in:

- "Classify_Registration_Status" node
- "Classify_Unclosed_Inquiry" node
- `openai_integration.js` file for lead conversion analysis parameters
- `openai_lead_conversion.js` file for customizing analysis logic

### Changing Follow-up Actions

You can customize what happens when an unclosed inquiry is identified by modifying:

- The Google Sheets format and columns
- Email templates and recipients
- Calendar reminder details
- WhatsApp follow-up message content
- AI-generated personalized follow-up strategies in `openai_integration.js`
- Lead analysis parameters and scoring in the OpenAI integration

## Workflow Logic Diagram

```
Trigger (Weekly Monday 9 AM)
  ↓
Get API Credentials
  ↓
Fetch WhatsApp Messages
  ↓
Extract Chat and Phone
  ↓
Classify Registration Status
  ↓
Filter Not Registered → [YES] → Create Excel Report
  ↓                                 ↓
Classify Unclosed Inquiry         Calendar Reminder
  ↓
Filter Unclosed Inquiries → [YES] → OpenAI Lead Analysis
                                     ↓
                                   Generate Conversion Insights
                                     ↓
                                   Create Personalized Follow-up
                                     ↓
                                   Send Email Alert
                                     ↓
                                   Send AI-Generated WhatsApp Follow-up
                                     ↓
                                   Update Dashboard with AI Insights
                                     ↓
                                   Log Activity
```

## Troubleshooting

- **API Connection Issues**: Verify your 360dialog API key is valid and has the correct permissions
- **Classification Problems**: Review and adjust the AI prompts for better accuracy
- **Email Delivery Failures**: Check email credentials and spam settings
- **Google Sheets Errors**: Ensure the sheet ID is correct and the sheet has appropriate columns

## Future Enhancements

- Enhance OpenAI integration with fine-tuned models specific to your business domain
- Implement A/B testing of AI-generated follow-up messages to optimize conversion rates
- Add real-time conversation analysis for immediate follow-up suggestions
- Expand AI insights with predictive lead scoring and conversion probability
- Implement multi-language support with OpenAI's translation capabilities
- Add integration with CRM systems to sync lead data and conversion insights
- Develop an advanced analytics dashboard for tracking AI-driven conversion metrics

## Support

For questions or assistance with this workflow, please contact craig or the development team.