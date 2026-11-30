'use client';

import React, { useEffect, useState } from 'react';
import {
  Mail,
  Trash2,
  CheckCircle2,
  Clock,
  User,
  Filter,
  AlertCircle,
  RefreshCw,
  Send,
  Eye,
  MailCheck,
  MailX,
  FileText,
  Sliders,
  Check,
  RotateCcw,
} from 'lucide-react';
import { adminApi } from '@/lib/adminApi';
import { useToast } from '@/components/admin/AdminToast';
import { AdminConfirmDialog } from '@/components/admin/AdminConfirmDialog';

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'inbox' | 'templates'>('inbox');
  const [filter, setFilter] = useState<'all' | 'unread' | 'email_failed' | 'email_sent'>('all');
  const [selectedMessage, setSelectedMessage] = useState<any>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [retryingId, setRetryingId] = useState<string | null>(null);

  // Template Manager state
  const [templates, setTemplates] = useState<any>(null);
  const [selectedTemplateType, setSelectedTemplateType] = useState<'owner_notification' | 'visitor_confirmation'>('owner_notification');
  const [templateForm, setTemplateForm] = useState<{ subject: string; htmlContent: string; textContent: string }>({
    subject: '',
    htmlContent: '',
    textContent: '',
  });
  const [templateSaving, setTemplateSaving] = useState(false);
  const [previewHtml, setPreviewHtml] = useState<string>('');

  const { toast } = useToast();

  const fetchMessages = async () => {
    setLoading(true);
    try {
      const data = await adminApi.getMessages();
      setMessages(data || []);
    } catch {
      toast('Failed to load inquiries', 'error');
    } finally {
      setLoading(false);
    }
  };

  const fetchTemplates = async () => {
    try {
      const data = await adminApi.getEmailTemplates();
      setTemplates(data);
      if (data && data[selectedTemplateType]) {
        setTemplateForm({
          subject: data[selectedTemplateType].subject || '',
          htmlContent: data[selectedTemplateType].htmlContent || '',
          textContent: data[selectedTemplateType].textContent || '',
        });
      }
    } catch {
      toast('Failed to load email templates', 'error');
    }
  };

  useEffect(() => {
    fetchMessages();
    fetchTemplates();
  }, []);

  useEffect(() => {
    if (templates && templates[selectedTemplateType]) {
      setTemplateForm({
        subject: templates[selectedTemplateType].subject || '',
        htmlContent: templates[selectedTemplateType].htmlContent || '',
        textContent: templates[selectedTemplateType].textContent || '',
      });
    }
  }, [selectedTemplateType, templates]);

  // Update live preview when html changes
  useEffect(() => {
    const sampleVars: Record<string, string> = {
      name: 'Maya Lin',
      email: 'maya@company.com',
      subject: 'Architecture Consultation',
      message: 'Hello Preeti, we would love to consult with you on our Next.js migration.',
      date: new Date().toLocaleString(),
      siteUrl: 'https://preetichikkali.dev',
    };

    let populated = templateForm.htmlContent || '';
    Object.keys(sampleVars).forEach((k) => {
      populated = populated.replace(new RegExp(`\\{\\{\\s*${k}\\s*\\}\\}`, 'g'), sampleVars[k]);
    });
    setPreviewHtml(populated);
  }, [templateForm.htmlContent]);

  const handleOpenMessage = async (msg: any) => {
    setSelectedMessage(msg);
    if (!msg.isRead) {
      try {
        await adminApi.markMessageRead(msg._id);
        setMessages((prev) =>
          prev.map((m) => (m._id === msg._id ? { ...m, isRead: true } : m))
        );
      } catch {
        // silent mark read failure
      }
    }
  };

  const handleToggleRead = async (msg: any, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      if (msg.isRead) {
        await adminApi.markMessageUnread(msg._id);
        setMessages((prev) =>
          prev.map((m) => (m._id === msg._id ? { ...m, isRead: false } : m))
        );
        if (selectedMessage?._id === msg._id) {
          setSelectedMessage({ ...selectedMessage, isRead: false });
        }
        toast('Marked as unread', 'info');
      } else {
        await adminApi.markMessageRead(msg._id);
        setMessages((prev) =>
          prev.map((m) => (m._id === msg._id ? { ...m, isRead: true } : m))
        );
        if (selectedMessage?._id === msg._id) {
          setSelectedMessage({ ...selectedMessage, isRead: true });
        }
        toast('Marked as read', 'success');
      }
    } catch {
      toast('Failed to update message status', 'error');
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await adminApi.deleteMessage(deleteId);
      setMessages((prev) => prev.filter((m) => m._id !== deleteId));
      if (selectedMessage?._id === deleteId) {
        setSelectedMessage(null);
      }
      toast('Message deleted', 'success');
    } catch {
      toast('Failed to delete message', 'error');
    } finally {
      setDeleteId(null);
    }
  };

  const handleRetryEmail = async (msgId: string, target: 'owner' | 'visitor') => {
    setRetryingId(`${msgId}-${target}`);
    try {
      const res = await adminApi.retryEmail(msgId, target);
      if (res.success) {
        toast(`Retry successful: ${target === 'owner' ? 'Owner notification' : 'Visitor confirmation'} sent`, 'success');
        if (res.data) {
          setMessages((prev) => prev.map((m) => (m._id === msgId ? res.data : m)));
          if (selectedMessage?._id === msgId) {
            setSelectedMessage(res.data);
          }
        }
      }
    } catch (err: any) {
      toast(err.response?.data?.message || `Failed to retry ${target} email`, 'error');
    } finally {
      setRetryingId(null);
    }
  };

  const handleSaveTemplate = async () => {
    try {
      setTemplateSaving(true);
      const res = await adminApi.updateEmailTemplate(selectedTemplateType, templateForm);
      if (res.success) {
        toast('Email template saved successfully', 'success');
        fetchTemplates();
      }
    } catch (err: any) {
      toast(err.response?.data?.message || 'Failed to save email template', 'error');
    } finally {
      setTemplateSaving(false);
    }
  };

  const handleResetTemplate = async () => {
    try {
      setTemplateSaving(true);
      const res = await adminApi.resetEmailTemplate(selectedTemplateType);
      if (res.success) {
        toast('Template restored to system defaults', 'info');
        fetchTemplates();
      }
    } catch {
      toast('Failed to restore default template', 'error');
    } finally {
      setTemplateSaving(false);
    }
  };

  // Filter messages
  const filteredMessages = messages.filter((m) => {
    if (filter === 'unread') return !m.isRead;
    if (filter === 'email_failed') {
      return m.ownerNotification?.status === 'failed' || m.visitorConfirmation?.status === 'failed';
    }
    if (filter === 'email_sent') {
      return m.ownerNotification?.status === 'sent' && m.visitorConfirmation?.status === 'sent';
    }
    return true;
  });

  const unreadCount = messages.filter((m) => !m.isRead).length;
  const failedEmailCount = messages.filter(
    (m) => m.ownerNotification?.status === 'failed' || m.visitorConfirmation?.status === 'failed'
  ).length;

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <Mail className="h-6 w-6 text-indigo-400" />
            Transmissions & Email Automation
          </h1>
          <p className="mt-1 text-sm text-zinc-400">
            Monitor inbound inquiries, track Resend delivery reliability, retry failed packets, and customize email templates.
          </p>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex rounded-lg border border-zinc-800 bg-zinc-900 p-1">
          <button
            onClick={() => setActiveTab('inbox')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-semibold uppercase tracking-wider transition-all ${
              activeTab === 'inbox' ? 'bg-indigo-600 text-white shadow' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Mail className="w-3.5 h-3.5" />
            Inbox ({messages.length})
          </button>
          <button
            onClick={() => setActiveTab('templates')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-semibold uppercase tracking-wider transition-all ${
              activeTab === 'templates' ? 'bg-indigo-600 text-white shadow' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            Email Templates
          </button>
        </div>
      </div>

      {activeTab === 'inbox' ? (
        <>
          {/* Status Metrics Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-900 flex items-center justify-between">
              <div>
                <div className="text-[11px] font-mono uppercase text-zinc-500">Total Inquiries</div>
                <div className="text-xl font-bold text-white mt-1">{messages.length}</div>
              </div>
              <Mail className="w-5 h-5 text-indigo-400" />
            </div>

            <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-900 flex items-center justify-between">
              <div>
                <div className="text-[11px] font-mono uppercase text-zinc-500">Unread Packets</div>
                <div className="text-xl font-bold text-amber-400 mt-1">{unreadCount}</div>
              </div>
              <Clock className="w-5 h-5 text-amber-400" />
            </div>

            <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-900 flex items-center justify-between">
              <div>
                <div className="text-[11px] font-mono uppercase text-zinc-500">Email Failures</div>
                <div className="text-xl font-bold text-red-400 mt-1">{failedEmailCount}</div>
              </div>
              <MailX className="w-5 h-5 text-red-400" />
            </div>

            <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-900 flex items-center justify-between">
              <div>
                <div className="text-[11px] font-mono uppercase text-zinc-500">Delivery Status</div>
                <div className="text-xs font-semibold text-emerald-400 mt-1">
                  Resend Service Ready
                </div>
              </div>
              <MailCheck className="w-5 h-5 text-emerald-400" />
            </div>
          </div>

          {/* Filter Bar */}
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-zinc-400" />
            <span className="text-xs font-medium text-zinc-400">Filter View:</span>
            <div className="flex gap-1.5 bg-zinc-900 p-1 rounded-lg border border-zinc-800 text-xs">
              <button
                onClick={() => setFilter('all')}
                className={`px-3 py-1 rounded transition-colors ${
                  filter === 'all' ? 'bg-zinc-800 text-white font-medium' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                All Messages ({messages.length})
              </button>
              <button
                onClick={() => setFilter('unread')}
                className={`px-3 py-1 rounded transition-colors ${
                  filter === 'unread' ? 'bg-zinc-800 text-amber-300 font-medium' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Unread ({unreadCount})
              </button>
              <button
                onClick={() => setFilter('email_failed')}
                className={`px-3 py-1 rounded transition-colors ${
                  filter === 'email_failed' ? 'bg-zinc-800 text-red-300 font-medium' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Failed Emails ({failedEmailCount})
              </button>
            </div>
          </div>

          {/* Messages & Detail Split View */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Column: Messages List */}
            <div className="lg:col-span-5 space-y-3">
              {loading ? (
                <div className="flex h-48 items-center justify-center">
                  <div className="h-6 w-6 animate-spin rounded-full border-2 border-indigo-500 border-t-transparent" />
                </div>
              ) : filteredMessages.length === 0 ? (
                <div className="p-8 text-center rounded-xl border border-zinc-800 bg-zinc-900 text-zinc-500 text-xs">
                  No transmissions found for this filter.
                </div>
              ) : (
                filteredMessages.map((m) => {
                  const isSelected = selectedMessage?._id === m._id;
                  const hasEmailFailure =
                    m.ownerNotification?.status === 'failed' || m.visitorConfirmation?.status === 'failed';

                  return (
                    <div
                      key={m._id}
                      onClick={() => handleOpenMessage(m)}
                      className={`p-4 rounded-xl border cursor-pointer transition-all ${
                        isSelected
                          ? 'border-indigo-500 bg-zinc-800/90 shadow-lg'
                          : m.isRead
                          ? 'border-zinc-800/70 bg-zinc-900/60 hover:bg-zinc-800/40'
                          : 'border-amber-500/30 bg-amber-500/5 hover:bg-amber-500/10'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2">
                          {!m.isRead && (
                            <span className="w-2 h-2 rounded-full bg-amber-400 shrink-0" title="Unread" />
                          )}
                          <span className="font-semibold text-sm text-zinc-100 truncate max-w-[180px]">
                            {m.name}
                          </span>
                        </div>
                        <span className="text-[10px] text-zinc-500 font-mono">
                          {new Date(m.createdAt).toLocaleDateString()}
                        </span>
                      </div>

                      <div className="text-xs font-medium text-zinc-300 mt-1 truncate">
                        {m.subject || 'General Inquiry'}
                      </div>

                      <p className="text-xs text-zinc-400 mt-1 line-clamp-2 leading-relaxed">
                        {m.message}
                      </p>

                      <div className="mt-3 flex items-center justify-between text-[11px] pt-2 border-t border-zinc-800/80">
                        <div className="flex items-center gap-2">
                          <span
                            className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-mono ${
                              m.ownerNotification?.status === 'sent'
                                ? 'bg-emerald-500/10 text-emerald-400'
                                : m.ownerNotification?.status === 'failed'
                                ? 'bg-red-500/10 text-red-400'
                                : 'bg-zinc-800 text-zinc-400'
                            }`}
                          >
                            Owner: {m.ownerNotification?.status || 'pending'}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-mono ${
                              m.visitorConfirmation?.status === 'sent'
                                ? 'bg-emerald-500/10 text-emerald-400'
                                : m.visitorConfirmation?.status === 'failed'
                                ? 'bg-red-500/10 text-red-400'
                                : 'bg-zinc-800 text-zinc-400'
                            }`}
                          >
                            Visitor: {m.visitorConfirmation?.status || 'pending'}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={(e) => handleToggleRead(m, e)}
                            className="text-zinc-500 hover:text-zinc-300 transition-colors"
                            title={m.isRead ? 'Mark as Unread' : 'Mark as Read'}
                          >
                            {m.isRead ? <Mail className="w-3.5 h-3.5" /> : <MailCheck className="w-3.5 h-3.5 text-amber-400" />}
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setDeleteId(m._id);
                            }}
                            className="text-zinc-500 hover:text-rose-400 transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Right Column: Message Detail Drawer */}
            <div className="lg:col-span-7">
              {selectedMessage ? (
                <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-6 space-y-6">
                  {/* Top Bar of Selected Message */}
                  <div className="flex items-start justify-between border-b border-zinc-800 pb-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold uppercase text-indigo-400">
                          TRANSMISSION RECORD
                        </span>
                        <span className="text-xs font-mono text-zinc-500">#{selectedMessage._id}</span>
                      </div>
                      <h2 className="text-lg font-bold text-white mt-1">
                        {selectedMessage.subject || 'General Inquiry'}
                      </h2>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={(e) => handleToggleRead(selectedMessage, e)}
                        className="px-3 py-1.5 rounded-lg border border-zinc-700 bg-zinc-800 text-xs font-medium text-zinc-300 hover:bg-zinc-700 hover:text-white transition-colors"
                      >
                        {selectedMessage.isRead ? 'Mark as Unread' : 'Mark as Read'}
                      </button>
                      <button
                        onClick={() => setDeleteId(selectedMessage._id)}
                        className="p-1.5 rounded-lg border border-red-500/20 bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors"
                        title="Delete Message"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Sender Coordinates */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-lg bg-zinc-950/60 border border-zinc-800/80 text-xs font-mono">
                    <div>
                      <span className="text-zinc-500 uppercase block text-[10px]">Sender Identity</span>
                      <span className="text-white font-bold">{selectedMessage.name}</span>
                    </div>
                    <div>
                      <span className="text-zinc-500 uppercase block text-[10px]">Return Frequency (Email)</span>
                      <a
                        href={`mailto:${selectedMessage.email}?subject=Re: ${selectedMessage.subject}`}
                        className="text-indigo-400 hover:underline"
                      >
                        {selectedMessage.email}
                      </a>
                    </div>
                    <div>
                      <span className="text-zinc-500 uppercase block text-[10px]">Dispatched At</span>
                      <span className="text-zinc-300">{new Date(selectedMessage.createdAt).toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="text-zinc-500 uppercase block text-[10px]">IP / User Agent</span>
                      <span className="text-zinc-400 truncate block">
                        {selectedMessage.ipAddress || 'Not recorded'}
                      </span>
                    </div>
                  </div>

                  {/* Message Content */}
                  <div>
                    <h4 className="text-xs font-mono uppercase text-zinc-400 mb-2">Message Packet</h4>
                    <div className="p-4 rounded-lg bg-zinc-950 border border-zinc-800 text-sm text-zinc-200 leading-relaxed whitespace-pre-wrap font-sans">
                      {selectedMessage.message}
                    </div>
                  </div>

                  {/* Email Delivery Tracking Status & Retries */}
                  <div className="border-t border-zinc-800 pt-5 space-y-3">
                    <h4 className="text-xs font-mono uppercase text-zinc-400">
                      Automated Email Delivery Tracking
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {/* Owner Notification Card */}
                      <div className="p-3.5 rounded-lg border border-zinc-800 bg-zinc-950/40 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-zinc-300">Owner Alert Email</span>
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase font-bold ${
                              selectedMessage.ownerNotification?.status === 'sent'
                                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                                : selectedMessage.ownerNotification?.status === 'failed'
                                ? 'bg-red-500/10 text-red-400 border border-red-500/20'
                                : 'bg-zinc-800 text-zinc-400'
                            }`}
                          >
                            {selectedMessage.ownerNotification?.status || 'pending'}
                          </span>
                        </div>
                        <div className="text-[11px] text-zinc-500 font-mono">
                          Attempts: {selectedMessage.ownerNotification?.attempts || 0}
                          {selectedMessage.ownerNotification?.sentAt && (
                            <span className="ml-2">
                              Sent: {new Date(selectedMessage.ownerNotification.sentAt).toLocaleTimeString()}
                            </span>
                          )}
                        </div>
                        {selectedMessage.ownerNotification?.lastError && (
                          <div className="text-[11px] text-red-400 bg-red-950/30 p-2 rounded border border-red-900/50">
                            Error: {selectedMessage.ownerNotification.lastError}
                          </div>
                        )}
                        <button
                          onClick={() => handleRetryEmail(selectedMessage._id, 'owner')}
                          disabled={retryingId === `${selectedMessage._id}-owner`}
                          className="w-full mt-2 inline-flex items-center justify-center gap-1.5 rounded bg-zinc-800 hover:bg-zinc-700 py-1.5 text-xs font-medium text-zinc-300 transition-colors disabled:opacity-50"
                        >
                          <RefreshCw
                            className={`w-3.5 h-3.5 ${
                              retryingId === `${selectedMessage._id}-owner` ? 'animate-spin' : ''
                            }`}
                          />
                          Retry Owner Dispatch
                        </button>
                      </div>

                      {/* Visitor Confirmation Card */}
                      <div className="p-3.5 rounded-lg border border-zinc-800 bg-zinc-950/40 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-zinc-300">Visitor Receipt Email</span>
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase font-bold ${
                              selectedMessage.visitorConfirmation?.status === 'sent'
                                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                                : selectedMessage.visitorConfirmation?.status === 'failed'
                                ? 'bg-red-500/10 text-red-400 border border-red-500/20'
                                : 'bg-zinc-800 text-zinc-400'
                            }`}
                          >
                            {selectedMessage.visitorConfirmation?.status || 'pending'}
                          </span>
                        </div>
                        <div className="text-[11px] text-zinc-500 font-mono">
                          Attempts: {selectedMessage.visitorConfirmation?.attempts || 0}
                          {selectedMessage.visitorConfirmation?.sentAt && (
                            <span className="ml-2">
                              Sent: {new Date(selectedMessage.visitorConfirmation.sentAt).toLocaleTimeString()}
                            </span>
                          )}
                        </div>
                        {selectedMessage.visitorConfirmation?.lastError && (
                          <div className="text-[11px] text-red-400 bg-red-950/30 p-2 rounded border border-red-900/50">
                            Error: {selectedMessage.visitorConfirmation.lastError}
                          </div>
                        )}
                        <button
                          onClick={() => handleRetryEmail(selectedMessage._id, 'visitor')}
                          disabled={retryingId === `${selectedMessage._id}-visitor`}
                          className="w-full mt-2 inline-flex items-center justify-center gap-1.5 rounded bg-zinc-800 hover:bg-zinc-700 py-1.5 text-xs font-medium text-zinc-300 transition-colors disabled:opacity-50"
                        >
                          <RefreshCw
                            className={`w-3.5 h-3.5 ${
                              retryingId === `${selectedMessage._id}-visitor` ? 'animate-spin' : ''
                            }`}
                          />
                          Retry Visitor Dispatch
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Direct Reply Link Button */}
                  <div className="pt-2">
                    <a
                      href={`mailto:${selectedMessage.email}?subject=Re: ${selectedMessage.subject}`}
                      className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-indigo-600/20 hover:bg-indigo-500 transition-colors"
                    >
                      <Send className="w-3.5 h-3.5" />
                      Reply Directly via Email Client
                    </a>
                  </div>
                </div>
              ) : (
                <div className="p-12 text-center rounded-xl border border-dashed border-zinc-800 text-zinc-500">
                  <Mail className="w-10 h-10 mx-auto text-zinc-600 mb-2" />
                  <div className="text-sm font-semibold text-zinc-300">No Transmission Selected</div>
                  <div className="text-xs text-zinc-500 mt-1">
                    Select a contact transmission on the left to review its content and track automated email delivery.
                  </div>
                </div>
              )}
            </div>
          </div>
        </>
      ) : (
        /* Email Template Studio View */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Controls Column */}
          <div className="lg:col-span-6 space-y-5">
            {/* Template Selector */}
            <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4 space-y-3">
              <label className="text-xs font-semibold uppercase text-zinc-400 block">
                Select Active Template
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedTemplateType('owner_notification')}
                  className={`p-3 rounded-lg border text-left transition-all ${
                    selectedTemplateType === 'owner_notification'
                      ? 'border-indigo-500 bg-indigo-500/10 text-white font-bold'
                      : 'border-zinc-800 bg-zinc-800/60 text-zinc-400 hover:text-white'
                  }`}
                >
                  <div className="text-xs">Owner Notification</div>
                  <div className="text-[11px] font-normal text-zinc-500 mt-0.5">Dispatched to Preeti</div>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedTemplateType('visitor_confirmation')}
                  className={`p-3 rounded-lg border text-left transition-all ${
                    selectedTemplateType === 'visitor_confirmation'
                      ? 'border-indigo-500 bg-indigo-500/10 text-white font-bold'
                      : 'border-zinc-800 bg-zinc-800/60 text-zinc-400 hover:text-white'
                  }`}
                >
                  <div className="text-xs">Visitor Confirmation</div>
                  <div className="text-[11px] font-normal text-zinc-500 mt-0.5">Dispatched to Sender</div>
                </button>
              </div>
            </div>

            {/* Template Form Inputs */}
            <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5 space-y-4">
              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1">
                  Subject Line Template
                </label>
                <input
                  type="text"
                  value={templateForm.subject}
                  onChange={(e) => setTemplateForm({ ...templateForm, subject: e.target.value })}
                  className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-xs text-white focus:border-indigo-500"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-medium text-zinc-400">
                    Branded HTML Content Template
                  </label>
                  <span className="text-[11px] text-zinc-500 font-mono">
                    Supported: &#123;&#123;name&#125;&#125;, &#123;&#123;email&#125;&#125;, &#123;&#123;subject&#125;&#125;, &#123;&#123;message&#125;&#125;, &#123;&#123;date&#125;&#125;
                  </span>
                </div>
                <textarea
                  rows={10}
                  value={templateForm.htmlContent}
                  onChange={(e) => setTemplateForm({ ...templateForm, htmlContent: e.target.value })}
                  className="w-full font-mono text-[11px] rounded-lg border border-zinc-700 bg-zinc-950 p-3 text-zinc-200 focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1">
                  Plaintext Fallback Template
                </label>
                <textarea
                  rows={4}
                  value={templateForm.textContent}
                  onChange={(e) => setTemplateForm({ ...templateForm, textContent: e.target.value })}
                  className="w-full font-mono text-[11px] rounded-lg border border-zinc-700 bg-zinc-950 p-3 text-zinc-200 focus:border-indigo-500"
                />
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-zinc-800">
                <button
                  type="button"
                  onClick={handleResetTemplate}
                  disabled={templateSaving}
                  className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Restore Defaults
                </button>

                <button
                  type="button"
                  onClick={handleSaveTemplate}
                  disabled={templateSaving}
                  className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-indigo-600/20 hover:bg-indigo-500 transition-colors disabled:opacity-50"
                >
                  <Check className="w-3.5 h-3.5" />
                  {templateSaving ? 'Saving...' : 'Save Template'}
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Live Rendered Email Preview */}
          <div className="lg:col-span-6 space-y-3">
            <div className="flex items-center justify-between rounded-t-xl border border-zinc-800 bg-zinc-900 px-4 py-2.5">
              <div className="flex items-center gap-2">
                <Eye className="h-4 w-4 text-indigo-400" />
                <span className="text-xs font-semibold text-zinc-200">Live HTML Email Preview</span>
              </div>
              <span className="rounded bg-zinc-800 px-2 py-0.5 text-[10px] font-mono text-zinc-400">
                Sample Data Populated
              </span>
            </div>

            <div className="rounded-b-xl border border-zinc-800 bg-zinc-950 p-2 overflow-hidden min-h-[500px]">
              <div className="w-full h-[540px] rounded bg-white overflow-hidden border border-zinc-700 shadow-inner">
                <iframe
                  srcDoc={previewHtml}
                  title="Rendered Email Preview"
                  className="w-full h-full border-0"
                  sandbox="allow-same-origin"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Dialog for Deletions */}
      <AdminConfirmDialog
        isOpen={Boolean(deleteId)}
        title="Delete Transmission Record?"
        message="Are you sure you want to delete this transmission record? This action will permanently remove it from the system."
        confirmLabel="Delete Record"
        isDestructive
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}
