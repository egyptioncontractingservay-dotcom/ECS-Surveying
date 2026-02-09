// ============================================
// ECS Database Management System
// Supabase Database Integration
// ============================================

class ECSDatabase {
    constructor() {
        this.supabase = window.supabase.createClient(
            'https://eoullpkxydcsbiseszmx.supabase.co',
            'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVvdWxscGt4eWRjc2Jpc2Vzem14Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzAzNzI0NDIsImV4cCI6MjA4NTk0ODQ0Mn0.dQgbztb9Gdelg8nEwNYY33N-4xY9svylEJuAaiCDtWc'
        );
    }

    // ===== MESSAGE MANAGEMENT =====
    
    async addMessage(messageData) {
        try {
            const { data, error } = await this.supabase
                .from('message')
                .insert([{
                    name: messageData.name,
                    email: messageData.email,
                    phone: messageData.phone,
                    subject: messageData.subject,
                    message: messageData.message
                }])
                .select();

            if (error) throw error;
            return data[0];
        } catch (error) {
            console.error('Error adding message:', error);
            throw error;
        }
    }

    async getMessages() {
        try {
            const { data, error } = await this.supabase
                .from('message')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) throw error;
            return data || [];
        } catch (error) {
            console.error('Error getting messages:', error);
            return [];
        }
    }

    async getMessageById(id) {
        try {
            const { data, error } = await this.supabase
                .from('message')
                .select('*')
                .eq('id', id)
                .single();

            if (error) throw error;
            return data;
        } catch (error) {
            console.error('Error getting message:', error);
            return null;
        }
    }

    async deleteMessage(id) {
        try {
            const { error } = await this.supabase
                .from('message')
                .delete()
                .eq('id', id);

            if (error) throw error;
            return true;
        } catch (error) {
            console.error('Error deleting message:', error);
            return false;
        }
    }

    async updateMessage(id, updates) {
        try {
            const { data, error } = await this.supabase
                .from('message')
                .update(updates)
                .eq('id', id)
                .select();

            if (error) throw error;
            return data[0];
        } catch (error) {
            console.error('Error updating message:', error);
            throw error;
        }
    }

    // ===== STATISTICS =====
    
    async getStats() {
        try {
            const { data, error } = await this.supabase
                .from('message')
                .select('*', { count: 'exact', head: true });

            if (error) throw error;

            return {
                totalMessages: data?.length || 0,
                lastUpdate: new Date().toISOString()
            };
        } catch (error) {
            console.error('Error getting stats:', error);
            return {
                totalMessages: 0,
                lastUpdate: new Date().toISOString()
            };
        }
    }

    // ===== UTILITY FUNCTIONS =====
    
    async exportData() {
        try {
            const messages = await this.getMessages();
            const data = {
                messages: messages,
                exportedAt: new Date().toISOString()
            };
            return JSON.stringify(data, null, 2);
        } catch (error) {
            console.error('Error exporting data:', error);
            return null;
        }
    }

    // ===== REALTIME SUBSCRIPTIONS =====
    
    subscribeToMessages(callback) {
        const channel = this.supabase
            .channel('message-changes')
            .on('postgres_changes', 
                { event: '*', schema: 'public', table: 'message' },
                callback
            )
            .subscribe();
        
        return channel;
    }

    unsubscribe(channel) {
        this.supabase.removeChannel(channel);
    }
}

// Initialize database
const db = new ECSDatabase();
