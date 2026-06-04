"use client";

import { FileText, Send, UserCheck, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function QuickActions({ onNoteFocus }: { onNoteFocus?: () => void }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Quick Actions</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-2">
        <Button variant="outline" size="sm" className="justify-start" onClick={onNoteFocus}>
          <FileText className="h-4 w-4" />
          Add Note
        </Button>
        <Button variant="outline" size="sm" className="justify-start">
          <Send className="h-4 w-4" />
          Send Match
        </Button>
        <Button variant="outline" size="sm" className="justify-start">
          <UserCheck className="h-4 w-4" />
          Verify Profile
        </Button>
        <Button variant="outline" size="sm" className="justify-start">
          <Calendar className="h-4 w-4" />
          Schedule Meeting
        </Button>
      </CardContent>
    </Card>
  );
}
