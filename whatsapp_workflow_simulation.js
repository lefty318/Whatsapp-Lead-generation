/**
 * WhatsApp Follow-up Workflow Simulation
 * 
 * This script simulates the execution of the n8n workflow for WhatsApp lead follow-up
 * It demonstrates how the workflow processes WhatsApp conversations, classifies them,
 * and takes appropriate follow-up actions.
 */

// Simulated WhatsApp API response
const mockApiResponse = {
  messages: [
    // Conversation 1: Unregistered user with unclosed inquiry
    {
      conversation: { id: 'whatsapp:+1234567890' },
      from: '+1234567890',
      timestamp: 1677649200, // March 1, 2023
      type: 'text',
      text: { body: "Hi, I'm interested in your service. How do I get started?" },
    },
    {
      conversation: { id: 'whatsapp:+1234567890' },
      from: 'support',
      timestamp: 1677649500,
      type: 'text',
      text: { body: 'Hello! Thanks for your interest. You can register on our website at example.com/register' }
    },
    {
      conversation: { id: 'whatsapp:+1234567890' },
      from: '+1234567890',
      timestamp: 1677650000,
      type: 'text',
      text: { body: 'What information do I need to provide for registration?' }
    },
    // No response to the last message - unclosed inquiry
    
    // Conversation 2: Registered user
    {
      conversation: { id: 'whatsapp:+9876543210' },
      from: '+9876543210',
      timestamp: 1677660000,
      type: 'text',
      text: { body: 'Hi, I need help accessing my account' }
    },
    {
      conversation: { id: 'whatsapp:+9876543210' },
      from: 'support',
      timestamp: 1677660300,
      type: 'text',
      text: { body: 'I can help with that. Can you confirm your registered email?' }
    },
    {
      conversation: { id: 'whatsapp:+9876543210' },
      from: '+9876543210',
      timestamp: 1677660600,
      type: 'text',
      text: { body: "It's user@example.com" }
    },
    {
      conversation: { id: 'whatsapp:+9876543210' },
      from: 'support',
      timestamp: 1677660900,
      type: 'text',
      text: { body: "Thanks! I've reset your password. You should receive an email shortly." }
    },
    {
      conversation: { id: 'whatsapp:+9876543210' },
      from: '+9876543210',
      timestamp: 1677661200,
      type: 'text',
      text: { body: 'Got it, thank you!' }
    },
    
    // Conversation 3: Unregistered user with closed inquiry
    {
      conversation: { id: 'whatsapp:+5555555555' },
      from: '+5555555555',
      timestamp: 1677670000,
      type: 'text',
      text: { body: 'What are your business hours?' }
    },
    {
      conversation: { id: 'whatsapp:+5555555555' },
      from: 'support',
      timestamp: 1677670300,
      type: 'text',
      text: { body: "We're open Monday to Friday, 9 AM to 5 PM EST." }
    },
    {
      // Conversation continues here
      conversation: { id: 'whatsapp:+5555555555' },
      from: '+5555555555',
      timestamp: 1677670600,
      type: 'text',
      text: { body: 'Perfect, thanks!' }
    }
  ]
};

// Simulate the workflow execution
console.log('🔄 Starting WhatsApp Follow-up Workflow Simulation');
console.log('⏱️  Trigger: Weekly Monday 6 AM');
console.log('-------------------------------------------');

// Step 1: Get API Credentials
logStep(1, 'Getting API Credentials');
const apiCredentials = {
  api_key: 'sim_api_key_12345',
  api_secret: 'sim_api_secret_67890',
  account_id: 'sim_account_123'
};
logSuccess('API Credentials Retrieved');

// Step 2: Fetch WhatsApp Messages
logStep(2, 'Fetching WhatsApp Messages');
logSuccess(`Retrieved ${mockApiResponse.messages.length} messages`);

// Step 3: Extract Chat and Phone
console.log('\n📝 Step 3: Extracting Chat and Phone Information');

// Group messages by conversation
const conversations = {};
for (const message of mockApiResponse.messages) {
  // Extract phone number from the conversation ID
  const phone = message.conversation.id.split(':')[1];
  
  // Validate phone number format
  if (!phone || !/^\+?[0-9]{10,15}$/.test(phone)) {
    console.warn(`⚠️ Invalid phone number format: ${message.conversation.id}`);
    continue;
  }
  
  if (!conversations[phone]) {
    conversations[phone] = [];
  }
  
  // Add message to the conversation
  if (message.type === 'text' && message.text && message.text.body) {
    conversations[phone].push({
      timestamp: message.timestamp,
      direction: message.from === phone ? 'incoming' : 'outgoing',
      text: message.text.body
    });
  }
}

// Process each conversation
const processedConversations = [];
for (const phone in conversations) {
  try {
    // Skip if no messages in conversation
    if (!conversations[phone].length) {
      console.warn(`⚠️ No valid messages found for phone: ${phone}`);
      continue;
    }
    
    // Sort messages by timestamp
    const sortedMessages = conversations[phone].sort((a, b) => a.timestamp - b.timestamp);
    
    // Create a readable chat transcript
    let chatText = '';
    for (const msg of sortedMessages) {
      const sender = msg.direction === 'incoming' ? 'Customer' : 'Support';
      chatText += `${sender}: ${msg.text}\n`;
    }
    
    // Create a shorter excerpt for notifications (last 3 messages)
    const recentMessages = sortedMessages.slice(-3);
    let chatExcerpt = '';
    for (const msg of recentMessages) {
      const sender = msg.direction === 'incoming' ? 'Customer' : 'Support';
      chatExcerpt += `${sender}: ${msg.text}\n`;
    }
    
    processedConversations.push({
      phone,
      chat_text: chatText,
      chat_excerpt: chatExcerpt,
      message_count: sortedMessages.length,
      last_message_date: new Date(sortedMessages[sortedMessages.length - 1].timestamp * 1000).toISOString()
    });
  } catch (error) {
    console.error(`❌ Error processing conversation for ${phone}:`, error.message);
  }
}

console.log(`✅ Extracted ${processedConversations.length} conversations`);

// Define logging utility functions for consistent formatting
function logStep(step, message) {
  console.log(`\n📝 Step ${step}: ${message}`);
}

function logSuccess(message) {
  console.log(`✅ ${message}`);
}

function logAction(emoji, message) {
  if (emoji) {
    console.log(`${emoji} ${message}`);
  } else {
    console.log(`   ${message}`);
  }
}

// Step 4-7: Process each conversation
try {
  // Load message templates - in a real implementation, this would load from the file
try {
  // This is commented out for the simulation, but would be used in production
  // const messageTemplates = require('./whatsapp_message_templates.json');
  // console.log(`✅ Loaded ${messageTemplates.templates.length} message templates`);
} catch (error) {
  console.error('❌ Error loading message templates:', error.message);
}
  
  processedConversations.forEach((conversation, index) => {
    console.log(`\n📝 Processing Conversation ${index + 1}: ${conversation.phone}`);
    console.log('Chat Transcript:');
    console.log(conversation.chat_text);
    
    // Step 4: Classify Registration Status
    logStep(4, 'Classifying Registration Status');
  
  // Simulate GPT-4 classification
  let registrationStatus;
  if (conversation.phone === '+9876543210') {
    registrationStatus = 'Registered';
  } else {
    registrationStatus = 'Not Registered';
  }
  
  logSuccess(`Registration Status: ${registrationStatus}`);

  // Step 5: Filter Not Registered
  if (registrationStatus === 'Not Registered') {
    logStep(5, 'Identified as Not Registered');
    
    // Add to Excel Report
    logAction('📊', 'Adding to Excel Report of Unregistered Leads');
    
    // Step 6: Classify Unclosed Inquiry
    logStep(6, 'Classifying Inquiry Status');
    
    // Simulate GPT-4 classification
    let inquiryStatus;
    if (conversation.phone === '+1234567890') {
      inquiryStatus = 'Unclosed Inquiry';
    } else {
      inquiryStatus = 'Closed';
    }
    
    logSuccess(`Inquiry Status: ${inquiryStatus}`);

    // Step 7: Filter Unclosed Inquiries
    if (inquiryStatus === 'Unclosed Inquiry') {
      logStep(7, 'Identified as Unclosed Inquiry');
      
      // Send Email Alert
      logAction('📧', 'Sending Email Alert:');
      logAction('', `Subject: Unclosed Client Inquiry Alert – ${conversation.phone}`);
      logAction('', `To: inquiries@yourdomain.com`);
      logAction('', `Content: Client Phone: ${conversation.phone}\nChat Extract: ${conversation.chat_excerpt}\nStatus: Not Registered | Unclosed Inquiry`);
      
      // Create Calendar Reminder
      logAction('\n📅', 'Creating Calendar Reminder');
      logAction('', 'Title: Follow-up on Unregistered Clients');
      logAction('', `Description: Link to Excel: https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID\n\nUnclosed Inquiries from this week's report:\n${conversation.phone}: ${conversation.chat_excerpt}`);
      
      // Send WhatsApp Follow-up
      logAction('\n💬', 'Sending WhatsApp Follow-up Message');
      logAction('', `To: ${conversation.phone}`);

      // Load message template from templates file
      try {
        // In a real implementation, this would load from the file
        // For simulation, we'll use the hardcoded template that matches the one in the JSON file
        const messageTemplate = {
          "name": "registration_followup",
          "language": "en",
          "content": "Hello! We noticed you had some questions about our service. Would you like to complete your registration or do you need any assistance? Our team is here to help.",
          "variables": []
        };
        logAction('', `Message: ${messageTemplate.content}`);
      } catch (error) {
        console.error('❌ Error loading message template:', error.message);
        // Fallback message if template loading fails
        logAction('', 'Message: Hello! We noticed you had some questions about our service. Would you like to complete your registration or do you need any assistance? Our team is here to help.');
      }
      
      // Log Activity
      logStep(8, 'Logging Activity');
      const logEntry = {
        timestamp: new Date().toISOString(),
        action: 'weekly_followup',
        phone: conversation.phone,
        status: 'Not Registered | Unclosed Inquiry',
        actions_taken: [
          'Added to spreadsheet',
          'Sent email alert',
          'Created calendar reminder',
          'Sent WhatsApp follow-up'
        ],
        success: true
      };
      logAction('', JSON.stringify(logEntry, null, 2));
    } else {
      logStep(7, 'Identified as Closed Inquiry - No further action needed');
    }
  } else {
    logStep(5, 'Identified as Registered - No further action needed');
  }
});

  // Close the try block for the main workflow
} catch (error) {
  console.error('\n❌ Error in workflow execution:', error.message);
} finally {
  console.log('\n-------------------------------------------');
  
  // Check if workflow completed successfully
  if (processedConversations && processedConversations.length > 0) {
    console.log('✅ Workflow Execution Completed Successfully');
    console.log('📊 Summary:');
    console.log(`- Total Conversations Processed: ${processedConversations.length}`);
    console.log(`- Unregistered Leads: ${processedConversations.filter(c => c.phone !== '+9876543210').length}`);
    console.log(`- Unclosed Inquiries: ${processedConversations.filter(c => c.phone === '+1234567890').length}`);
    console.log(`- Follow-up Messages Sent: ${processedConversations.filter(c => c.phone === '+1234567890').length}`);
  } else {
    console.log('⚠️ Workflow Execution Completed with Issues');
    console.log('📊 Summary: No conversations were successfully processed');
  }
}