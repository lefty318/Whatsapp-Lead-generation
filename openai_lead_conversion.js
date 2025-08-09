/**
 * OpenAI Lead Conversion Integration
 * 
 * This script connects the WhatsApp workflow with OpenAI to analyze conversations
 * and generate insights for lead conversion.
 */

// Import the OpenAI integration module
const openaiIntegration = require('./openai_integration.js');

// Mock data for demonstration purposes
const mockConversations = [
    {
        phone: "+1234567890",
        status: "unregistered",
        inquiry_status: "unclosed",
        messages: [
            { 
                direction: "incoming", 
                timestamp: "2023-06-01T10:15:00Z", 
                content: "Hi, what information do I need to provide for registration?" 
            },
            { 
                direction: "outgoing", 
                timestamp: "2023-06-01T10:17:00Z", 
                content: "Hello! For registration, we just need your name, email, and a password. Would you like to register now?" 
            },
            { 
                direction: "incoming", 
                timestamp: "2023-06-01T10:20:00Z", 
                content: "I'm not ready yet. Do you collect any other personal information during registration?" 
            },
            { 
                direction: "outgoing", 
                timestamp: "2023-06-01T10:22:00Z", 
                content: "No, we only collect the minimum information needed. Your privacy is important to us. You can read our privacy policy at our website. Let me know if you have any other questions!" 
            }
        ]
    },
    {
        phone: "+5555555555",
        status: "unregistered",
        inquiry_status: "unclosed",
        messages: [
            { 
                direction: "incoming", 
                timestamp: "2023-06-02T14:30:00Z", 
                content: "What are your business hours?" 
            },
            { 
                direction: "outgoing", 
                timestamp: "2023-06-02T14:32:00Z", 
                content: "We're open Monday to Friday, 9 AM to 6 PM. Our customer support is available 24/7 for registered users. Would you like to know more about our services?" 
            }
        ]
    },
    {
        phone: "+9876543210",
        status: "unregistered",
        inquiry_status: "unclosed",
        messages: [
            { 
                direction: "incoming", 
                timestamp: "2023-06-03T09:45:00Z", 
                content: "How much does your service cost?" 
            },
            { 
                direction: "outgoing", 
                timestamp: "2023-06-03T09:47:00Z", 
                content: "Our basic plan starts at $9.99/month, and our premium plan is $19.99/month. Both plans come with a 14-day free trial. Would you like me to send you more details about what's included in each plan?" 
            },
            { 
                direction: "incoming", 
                timestamp: "2023-06-03T09:50:00Z", 
                content: "Yes, please send me the details. And do I need to provide payment information to start the free trial?" 
            },
            { 
                direction: "outgoing", 
                timestamp: "2023-06-03T09:52:00Z", 
                content: "I've sent the plan details to your email. No, you don't need to provide payment information to start the free trial. You'll only be asked for payment if you decide to continue after the trial period. Would you like to start your free trial now?" 
            }
        ]
    }
];

/**
 * Main function to analyze conversations and generate lead conversion insights
 */
async function analyzeLeadConversions() {
    console.log("Starting OpenAI lead conversion analysis...");
    
    try {
        // In a real implementation, this would fetch conversations from the WhatsApp API
        // For this demo, we'll use the mock data
        const conversations = mockConversations;
        
        console.log(`Analyzing ${conversations.length} conversations for lead conversion potential...`);
        
        // Analyze each conversation individually
        const analysisPromises = conversations.map(conversation => 
            openaiIntegration.analyzeConversationWithOpenAI(conversation)
        );
        
        // Wait for all analyses to complete
        const conversationAnalyses = await Promise.all(analysisPromises);
        
        // Combine the conversation data with the analyses
        const analyzedLeads = conversations.map((conversation, index) => ({
            phone: conversation.phone,
            status: conversation.status,
            inquiry_status: conversation.inquiry_status,
            message_count: conversation.messages.length,
            last_message_date: new Date(conversation.messages[conversation.messages.length - 1].timestamp).toLocaleDateString(),
            analysis: conversationAnalyses[index]
        }));
        
        // Generate dashboard insights from all conversations
        const dashboardInsights = await openaiIntegration.generateDashboardInsights(conversations);
        
        // Log the results
        console.log("Lead conversion analysis completed.");
        console.log("Dashboard Insights:", JSON.stringify(dashboardInsights, null, 2));
        console.log("Analyzed Leads:", JSON.stringify(analyzedLeads, null, 2));
        
        // Return the results
        return {
            leads: analyzedLeads,
            insights: dashboardInsights
        };
    } catch (error) {
        console.error("Error in lead conversion analysis:", error);
        throw error;
    }
}

/**
 * Function to generate a personalized follow-up plan for a specific lead
 * @param {string} phoneNumber - The phone number of the lead
 */
async function generateFollowUpPlan(phoneNumber) {
    console.log(`Generating personalized follow-up plan for ${phoneNumber}...`);
    
    try {
        // Find the conversation for this phone number
        const conversation = mockConversations.find(conv => conv.phone === phoneNumber);
        
        if (!conversation) {
            throw new Error(`No conversation found for phone number: ${phoneNumber}`);
        }
        
        // Analyze the conversation
        const analysis = await openaiIntegration.analyzeConversationWithOpenAI(conversation);
        
        // Generate a personalized follow-up plan
        const leadData = {
            phone: conversation.phone,
            status: conversation.status,
            inquiry_status: conversation.inquiry_status,
            message_count: conversation.messages.length,
            last_message_date: new Date(conversation.messages[conversation.messages.length - 1].timestamp).toLocaleDateString()
        };
        
        const followUpPlan = await openaiIntegration.generatePersonalizedFollowUpPlan(leadData, analysis);
        
        console.log("Personalized follow-up plan generated:", JSON.stringify(followUpPlan, null, 2));
        
        return followUpPlan;
    } catch (error) {
        console.error("Error generating follow-up plan:", error);
        throw error;
    }
}

// If this script is run directly, execute the analysis
if (require.main === module) {
    analyzeLeadConversions()
        .then(() => {
            console.log("Lead conversion analysis completed successfully.");
        })
        .catch(error => {
            console.error("Lead conversion analysis failed:", error);
        });
}

// Export the functions for use in other files
module.exports = {
    analyzeLeadConversions,
    generateFollowUpPlan
};