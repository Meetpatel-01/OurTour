import React, { useState } from "react";
import { SimulatedEmail } from "../types";
import { api } from "../api";
import {
  Mail,
  CheckCircle2,
  Clock,
  Trash2,
  ArrowLeft,
  RefreshCw,
  Send,
  Sparkles,
} from "lucide-react";

interface MailboxProps {
  emails: SimulatedEmail[];
  unreadCount: number;
  onRefresh: () => void;
  setActiveView: (view: string) => void;
}

export default function Mailbox({
  emails,
  unreadCount,
  onRefresh,
  setActiveView,
}: MailboxProps) {
  const [selectedEmail, setSelectedEmail] = useState<SimulatedEmail | null>(
    null,
  );
  const [isSyncing, setIsSyncing] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleSync = async () => {
    setIsSyncing(true);
    try {
      await onRefresh();
    } catch (e) {
      console.warn("Mail sync failed:", e);
    }
    setTimeout(() => {
      setIsSyncing(false);
    }, 400); // 400ms visual spin effect
  };

  const handleDeleteEmail = async (emailId: string) => {
    if (isDeleting) return;
    setIsDeleting(true);
    try {
      await api.deleteEmail(emailId);
      setSelectedEmail(null);
      await onRefresh();
    } catch (error) {
      console.error("Error deleting email:", error);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Title */}
      <div className="border-b border-gray-100 pb-4 mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="bg-amber-500/10 text-amber-700 px-3 py-1 rounded-md text-[10px] uppercase font-black tracking-wider inline-block">
            LIVE EMAIL SANDBOX
          </span>
          <h2 className="text-2xl font-black text-slate-900 uppercase mt-1">
            Dev Sandbox Notification Hub
          </h2>
          <p className="text-xs text-gray-500 font-semibold mt-1">
            Browse transactional emails, custom visual flyers, and automated
            confirmation flyers dispatched by booking events.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleSync}
            disabled={isSyncing}
            className="p-2.5 bg-white border border-gray-100 rounded-xl hover:bg-gray-50 disabled:bg-gray-50 flex items-center gap-1.5 text-xs text-gray-700 font-bold shadow-sm transition-all cursor-pointer"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 text-amber-500 ${isSyncing ? "animate-spin" : ""}`}
            />{" "}
            {isSyncing ? "Syncing..." : "Sync Emails"}
          </button>
          <button
            onClick={() => setActiveView("explore")}
            className="bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-extrabold uppercase tracking-wide py-2.5 px-4.5 rounded-xl transition-all h-fit shadow-md shadow-amber-500/10"
          >
            Explore Tours
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left column: Sent emails index */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden h-150 flex flex-col">
          <div className="bg-slate-900 text-white p-4 flex justify-between items-center shrink-0 border-b border-slate-800">
            <span className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
              <Mail className="w-4 h-4 text-amber-500" /> Outbox (
              {emails.length} Sent messages)
            </span>
            {unreadCount > 0 && (
              <span className="bg-amber-500 text-slate-950 font-black text-[9px] py-1 px-2 rounded-full animate-pulse">
                {unreadCount} NEW ITEMS
              </span>
            )}
          </div>

          <div className="grow overflow-y-auto divide-y divide-gray-50">
            {emails.length === 0 ? (
              <div className="p-8 text-center text-gray-400 font-semibold flex flex-col items-center justify-center h-full">
                <Trash2 className="w-8 h-8 text-gray-300 mb-2" />
                <p className="text-xs">Sandbox mailbox is completely empty.</p>
                <p className="text-[10px] text-gray-400 font-normal mt-1 max-w-62.5">
                  Fill a holiday booking form and watch transactional PDFs fly
                  instantly into this simulated hub.
                </p>
              </div>
            ) : (
              [...emails].reverse().map((email) => {
                const isActive = selectedEmail?.id === email.id;
                return (
                  <div
                    key={email.id}
                    onClick={() => {
                      setSelectedEmail(email);
                      email.read = true; // Simple state update
                    }}
                    className={`p-4 cursor-pointer hover:bg-amber-50/20 transition-all text-left ${
                      isActive
                        ? "bg-amber-50/50 border-l-4 border-l-amber-500"
                        : ""
                    } ${!email.read ? "font-semibold bg-blue-50/10" : ""}`}
                  >
                    <div className="flex justify-between items-start gap-2 mb-1.5">
                      <span className="text-[10px] text-gray-400 font-extrabold break-all font-mono">
                        TO: {email.toEmail}
                      </span>
                      <span className="text-[10px] text-amber-600 font-bold font-mono">
                        {new Date(email.sentAt).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>

                    <h4 className="text-xs font-black text-slate-950 line-clamp-1 mb-1">
                      {email.subject}
                    </h4>
                    <p className="text-[10px] text-gray-400 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-500" /> Live
                      Delivery Complete
                    </p>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right column: HTML email viewer */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-gray-100 shadow-lg overflow-hidden h-150 flex flex-col">
          <div className="bg-gray-50/70 p-4 border-b border-gray-100 shrink-0 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
              <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 pl-2">
                Responsive Email Live previewer
              </span>
            </div>
            {selectedEmail && (
              <button
                id="delete-selected-email-btn"
                onClick={() => handleDeleteEmail(selectedEmail.id)}
                disabled={isDeleting}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-rose-50 hover:bg-rose-100 disabled:bg-rose-100/50 text-rose-600 font-black text-[10px] uppercase tracking-wider rounded-lg border border-rose-100 transition-all cursor-pointer shadow-sm ml-2"
                title="Delete Selected Email"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{isDeleting ? "Deleting..." : "Delete Email"}</span>
              </button>
            )}
          </div>

          <div className="grow overflow-auto bg-gray-50 p-6 md:p-8 flex flex-col items-center">
            {selectedEmail ? (
              <div
                className="w-full max-w-155 flex flex-col gap-4"
                style={{ contentVisibility: "auto" }}
              >
                {/* Simulated Envelope Details / Header Panel */}
                <div className="bg-white rounded-2xl border border-gray-100 p-4.5 shadow-sm flex flex-col gap-2.5 text-xs">
                  <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                    <span className="text-gray-400 font-black uppercase text-[8px] tracking-widest">
                      TRANSACTIONAL DISPATCH STAMP
                    </span>
                    <span className="bg-emerald-500/10 text-emerald-700 px-2 py-0.5 rounded-md font-black text-[9px] tracking-wider uppercase">
                      ✓ Delivered
                    </span>
                  </div>
                  <div className="grid grid-cols-1 gap-1.5 text-slate-700 font-semibold">
                    <p className="flex items-center gap-1.5">
                      <span className="text-gray-400 font-bold uppercase text-[9px] tracking-wider min-w-12.5 inline-block">
                        From:
                      </span>{" "}
                      <span className="font-bold text-slate-800">
                        Our Trip Gateway
                        &lt;auto-reply@tripgoasia-sandbox.org&gt;
                      </span>
                    </p>
                    <p className="flex items-center gap-1.5">
                      <span className="text-gray-400 font-bold uppercase text-[9px] tracking-wider min-w-12.5 inline-block">
                        To:
                      </span>{" "}
                      <span className="font-mono text-slate-800 font-bold">
                        {selectedEmail.toEmail}
                      </span>
                    </p>
                    <p className="flex items-center gap-1.5">
                      <span className="text-gray-400 font-bold uppercase text-[9px] tracking-wider min-w-12.5 inline-block">
                        Subject:
                      </span>{" "}
                      <span className="font-black text-slate-900">
                        {selectedEmail.subject}
                      </span>
                    </p>
                    <p className="flex items-center gap-1.5">
                      <span className="text-gray-400 font-bold uppercase text-[9px] tracking-wider min-w-12.5 inline-block">
                        Sent At:
                      </span>{" "}
                      <span className="text-gray-500">
                        {new Date(selectedEmail.sentAt).toLocaleString()}
                      </span>
                    </p>
                  </div>
                </div>

                {/* HTML Body Injector - Render the pure raw template directly */}
                <div
                  className="rounded-2xl overflow-hidden shadow-xl w-full max-w-full overflow-x-auto bg-white"
                  dangerouslySetInnerHTML={{ __html: selectedEmail.bodyHtml }}
                />
              </div>
            ) : (
              <div className="text-center text-gray-400 font-semibold my-auto flex flex-col items-center">
                <Sparkles className="w-10 h-10 text-amber-400 animate-spin-slow mb-3" />
                <p className="text-xs">No Message Selected</p>
                <p className="text-[10px] text-gray-400 font-normal mt-1">
                  Select an email from the left outbox listing to review HTML
                  layouts & templates.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
