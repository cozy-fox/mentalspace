import React from 'react';
import { useParams } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/basic/card';
import { InfoDisplay, InfoSection } from '@/components/basic/InfoDisplay';
import { LoadingState } from '@/components/basic/loading-state';
import { Calendar, AlertTriangle, Clock, DollarSign, CheckCircle } from 'lucide-react';
import { format } from 'date-fns';
import { useQuery } from '@tanstack/react-query';
import { noteService } from '@/services/noteService';
import NoteViewLayout from '../components/layout/NoteViewLayout';
import { 
  CANCELLATION_INITIATORS, 
  NOTIFICATION_METHODS, 
  BILLING_STATUS_OPTIONS 
} from '@/types/enums/notesEnum';

const CancellationNoteViewPage = () => {
  const { noteId } = useParams();
  
  const { data: noteData, isLoading } = useQuery({
    queryKey: ['note', noteId],
    queryFn: async () => {
      if (!noteId) return null;
      return await noteService.getNote(noteId);
    },
    enabled: !!noteId,
  });

  if (isLoading) {
    return (
      <div className="py-8">
        <LoadingState count={4} />
      </div>
    );
  }

  if (!noteData) {
    return null; // NoteViewLayout will handle the not found state
  }

  const getCancellationInitiatorLabel = (value: string) => {
    const initiator = CANCELLATION_INITIATORS.find(i => i.value === value);
    return initiator ? initiator.label : value;
  };

  const getNotificationMethodLabel = (value: string) => {
    const method = NOTIFICATION_METHODS.find(m => m.value === value);
    return method ? method.label : value;
  };

  const getBillingStatusLabel = (value: string) => {
    const status = BILLING_STATUS_OPTIONS.find(s => s.value === value);
    return status ? status.label : value;
  };

  return (
    <NoteViewLayout
      note={noteData}
      noteType="cancellation_note"
      icon={Calendar}
      title="Cancellation Note"
    >
      {/* Session Information Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-blue-600" />
            Session Information
          </CardTitle>
        </CardHeader>
        <CardContent>
          <InfoSection title="Session Details">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InfoDisplay 
                label="Scheduled Session Date" 
                value={noteData.content.sessionDate ? format(new Date(noteData.content.sessionDate), 'PPP') : null} 
              />
              <InfoDisplay 
                label="Scheduled Session Time" 
                value={noteData.content.sessionTime} 
              />
              <InfoDisplay 
                label="Note Date" 
                value={noteData.content.noteDate ? format(new Date(noteData.content.noteDate), 'PPP') : null} 
              />
            </div>
          </InfoSection>
        </CardContent>
      </Card>

      {/* Cancellation Details Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-amber-600" />
            Cancellation Details
          </CardTitle>
        </CardHeader>
        <CardContent>
          <InfoSection title="Cancellation Information">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InfoDisplay 
                label="Cancellation Initiated By" 
                value={getCancellationInitiatorLabel(noteData.content.cancellationInitiator)} 
              />
              <InfoDisplay 
                label="Notification Method" 
                value={getNotificationMethodLabel(noteData.content.notificationMethod)} 
              />
              <InfoDisplay 
                label="Advance Notice" 
                value={noteData.content.advanceNoticeHours ? `${noteData.content.advanceNoticeHours} hours` : null} 
              />
              <InfoDisplay 
                label="Reason for Cancellation" 
                value={noteData.content.cancellationReason} 
              />
            </div>
          </InfoSection>
        </CardContent>
      </Card>

      {/* Billing & Policy Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5 text-green-600" />
            Billing & Policy Information
          </CardTitle>
        </CardHeader>
        <CardContent>
          <InfoSection title="Billing Details">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InfoDisplay 
                label="Billing Status" 
                value={getBillingStatusLabel(noteData.content.billingStatus)} 
              />
              <InfoDisplay 
                label="Charge Amount" 
                value={noteData.content.chargeAmount ? `$${noteData.content.chargeAmount}` : null} 
              />
              <InfoDisplay 
                label="Policy Violation" 
                value={noteData.content.policyViolation ? 'Yes' : 'No'} 
              />
              {noteData.content.policyViolation && (
                <InfoDisplay 
                  label="Policy Violation Details" 
                  value={noteData.content.policyDetails} 
                />
              )}
            </div>
          </InfoSection>
        </CardContent>
      </Card>

      {/* Rescheduling Section */}
      {noteData.content.willReschedule && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-blue-600" />
              Rescheduling Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <InfoSection title="Rescheduling Details">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <InfoDisplay 
                  label="Will Reschedule" 
                  value="Yes" 
                />
                <InfoDisplay 
                  label="New Session Date" 
                  value={noteData.content.rescheduleDate ? format(new Date(noteData.content.rescheduleDate), 'PPP') : null} 
                />
                <InfoDisplay 
                  label="New Session Time" 
                  value={noteData.content.rescheduleTime} 
                />
                <InfoDisplay 
                  label="Rescheduling Notes" 
                  value={noteData.content.rescheduleNotes} 
                />
              </div>
            </InfoSection>
          </CardContent>
        </Card>
      )}

      {/* Follow-up & Provider Notes Section */}
      <Card>
        <CardHeader>
          <CardTitle>Follow-up & Provider Notes</CardTitle>
        </CardHeader>
        <CardContent>
          <InfoSection title="Follow-up Information">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InfoDisplay 
                label="Follow-up Required" 
                value={noteData.content.followUpRequired ? 'Yes' : 'No'} 
              />
              <InfoDisplay 
                label="Provider Notes" 
                value={noteData.content.providerNotes} 
              />
            </div>
          </InfoSection>
        </CardContent>
      </Card>

      {/* Note Status Section */}
      <Card>
        <CardHeader>
          <CardTitle>Note Status</CardTitle>
        </CardHeader>
        <CardContent>
          <InfoSection title="Status Information">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InfoDisplay 
                label="Status" 
                value={noteData.status.replace('_', ' ').toUpperCase()} 
              />
              <InfoDisplay 
                label="Created" 
                value={format(new Date(noteData.createdAt), 'PPP p')} 
              />
              <InfoDisplay 
                label="Last Updated" 
                value={format(new Date(noteData.updatedAt), 'PPP p')} 
              />
              {noteData.signedAt && (
                <InfoDisplay 
                  label="Signed At" 
                  value={format(new Date(noteData.signedAt), 'PPP p')} 
                />
              )}
              {noteData.signedBy && (
                <InfoDisplay 
                  label="Signed By" 
                  value={noteData.signedBy} 
                />
              )}
            </div>
          </InfoSection>
        </CardContent>
      </Card>

      {/* Finalization Status */}
      {noteData.status === 'signed' && (
        <Card className="border-green-200 bg-green-50">
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <div>
                <p className="font-medium text-green-900">Note Finalized</p>
                <p className="text-sm text-green-800">
                  Signed by: {noteData.signedBy} on {noteData.signedAt && format(new Date(noteData.signedAt), 'PPP p')}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </NoteViewLayout>
  );
};

export default CancellationNoteViewPage;

