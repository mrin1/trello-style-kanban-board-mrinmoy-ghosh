"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, GripVertical } from "lucide-react";
import { Task } from "@/types/kanban";
import { TaskCardProps } from "@/types/card";

export function TaskCard({ task, provided }: TaskCardProps) {
  return (
    <Card
      ref={provided.innerRef}
      {...provided.draggableProps}
      className="group relative bg-white/5 backdrop-blur-sm border-white/10 hover:border-white/30 hover:shadow-lg hover:shadow-indigo-500/10 transition-all mb-3 cursor-grab active:cursor-grabbing overflow-hidden"
    >
      <CardHeader className="p-4 pb-2 flex flex-row items-start gap-2">
        <div
          {...provided.dragHandleProps}
          className="mt-1 text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity cursor-grab hover:text-amber-400"
        >
          <GripVertical className="h-4 w-4" />
        </div>
        <CardTitle className="text-sm font-medium text-slate-200 leading-snug">
          {task.title}
        </CardTitle>
      </CardHeader>

      <CardContent className="p-4 pt-0 pl-10">
        {task.description && (
          <p className="text-xs text-slate-400 line-clamp-2 mb-3">
            {task.description}
          </p>
        )}

        {task.due_date && (
          <Badge
            variant="outline"
            className="text-emerald-400 border-emerald-400/30 bg-emerald-400/10 rounded-md px-2 py-0.5 text-[10px] font-semibold tracking-wider"
          >
            <Clock className="w-3 h-3 mr-1 inline" />
            {new Date(task.due_date).toLocaleDateString()}
          </Badge>
        )}
      </CardContent>
    </Card>
  );
}
