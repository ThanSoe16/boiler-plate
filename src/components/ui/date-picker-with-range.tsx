"use client"

import * as React from "react"
import { format } from "date-fns"
import { Calendar as CalendarIcon } from "lucide-react"
import { DateRange } from "react-day-picker"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

interface DatePickerWithRangeProps {
  className?: string;
  value?: DateRange;
  onChange?: (date: DateRange | undefined) => void;
}

export function DatePickerWithRange({
  className,
  value,
  onChange,
}: DatePickerWithRangeProps) {
  const [date, setDate] = React.useState<DateRange | undefined>(value)

  const handleDayClick = (day: Date) => {
    if (!date?.from || !date?.to) {
      // Normal selection when no complete range exists
      const newDate = !date?.from 
        ? { from: day, to: undefined }
        : { from: date.from, to: day };
      setDate(newDate);
      onChange?.(newDate);
      return;
    }

    // When a complete range exists
    if (day > date.to) {
      // If selected date is after current 'to', update 'to'
      const newDate = { from: date.from, to: day };
      setDate(newDate);
      onChange?.(newDate);
    } else if (day < date.from) {
      // If selected date is before current 'from', update 'from'
      const newDate = { from: day, to: date.to };
      setDate(newDate);
      onChange?.(newDate);
    } else {
      // If selected date is between current range
      const diffFromStart = Math.abs(day.getTime() - date.from.getTime());
      const diffFromEnd = Math.abs(date.to.getTime() - day.getTime());
      
      if (diffFromStart < diffFromEnd) {
        // Closer to start, update 'from'
        const newDate = { from: day, to: date.to };
        setDate(newDate);
        onChange?.(newDate);
      } else {
        // Closer to end, update 'to'
        const newDate = { from: date.from, to: day };
        setDate(newDate);
        onChange?.(newDate);
      }
    }
  };

  return (
    <div className={cn("grid gap-2", className)}>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            id="date"
            variant={"outline"}
            className={cn(
              "w-[300px] justify-start text-left font-normal",
              !date && "text-muted-foreground"
            )}
          >
            <CalendarIcon className="mr-2 h-4 w-4" />
            {date?.from ? (
              date.to ? (
                <>
                  {format(date.from, "LLL dd, y")} -{" "}
                  {format(date.to, "LLL dd, y")}
                </>
              ) : (
                format(date.from, "LLL dd, y")
              )
            ) : (
              <span>Pick a date</span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[560px] p-0" align="end">
          <Calendar
            initialFocus
            mode="range"
            defaultMonth={date?.from}
            selected={date}
            numberOfMonths={2}
            pagedNavigation
            showOutsideDays={false}
            onDayClick={handleDayClick}
            onSelect={undefined}
          />
        </PopoverContent>
      </Popover>
    </div>
  )
}