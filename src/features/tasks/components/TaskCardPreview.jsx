"use client";

import { memo } from "react";
import { Card, CardContent, CardHeader } from "@/shared/components/ui/card";
import { Badge } from "@/shared/components/ui/badge";
import { getColumnLabel } from "../utils/taskHelpers";

export const TaskCardPreview = memo(function TaskCardPreview({ task }) {
  return (
    <Card className="cursor-grabbing shadow-xl">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 py-2">
        <Badge variant="secondary" className="w-fit">
          {getColumnLabel(task.column)}
        </Badge>
      </CardHeader>
      <CardContent className="pt-0">
        <h4 className="font-medium text-sm">{task.title}</h4>
        {task.description && (
          <p className="mt-1 text-xs text-muted-foreground line-clamp-2">
            {task.description}
          </p>
        )}
      </CardContent>
    </Card>
  );
});
