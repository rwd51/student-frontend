'use client';

import { CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';
import { StaticDatePicker } from '@mui/x-date-pickers/StaticDatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { createTheme, ThemeProvider } from '@mui/material/styles';

import { cn } from '@/lib/utils';
import { Label } from '@/components/ui/label';

interface DateRange {
  from: Date;
  to?: Date;
}

interface DateRangePickerProps {
  date?: DateRange;
  onDateChange?: (date: DateRange | undefined) => void;
  className?: string;
  label?: string;
}

// Dark theme for MUI components
const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#3b82f6', // blue-500
    },
    background: {
      default: '#1e293b', // slate-800
      paper: '#1e293b', // slate-700
    },
    text: {
      primary: '#f1f5f9', // slate-100
      secondary: '#cbd5e1', // slate-300
      disabled: '#64748b', // slate-500
    },
  },
});

// Custom Calendar Component for Date Range using MUI
function CustomRangeCalendar({
  selectedDate,
  onDateSelect,
  disabled = false,
  minDate,
  maxDate,
  label,
}: {
  selectedDate?: Date;
  onDateSelect: (date: Date | undefined) => void;
  disabled?: boolean;
  minDate?: Date;
  maxDate?: Date;
  label?: string;
}) {
  const handleDateChange = (date: Date | null) => {
    onDateSelect(date || undefined);
  };

  // Ensure we have a valid date or null
  const dateValue =
    selectedDate instanceof Date && !isNaN(selectedDate.getTime())
      ? selectedDate
      : null;

  // Ensure min/max dates are valid
  const validMinDate =
    minDate instanceof Date && !isNaN(minDate.getTime()) ? minDate : undefined;
  const validMaxDate =
    maxDate instanceof Date && !isNaN(maxDate.getTime()) ? maxDate : undefined;

  return (
    <div className='bg-slate-800/60 backdrop-blur-sm rounded-xl border border-slate-700 p-4'>
      {label && (
        <div className='mb-3'>
          <Label className='text-sm text-slate-400 font-medium'>{label}</Label>
        </div>
      )}

      <ThemeProvider theme={darkTheme}>
        <LocalizationProvider dateAdapter={AdapterDateFns}>
          <StaticDatePicker
            value={dateValue}
            onChange={handleDateChange}
            disabled={disabled}
            minDate={validMinDate}
            maxDate={validMaxDate}
            displayStaticWrapperAs='desktop'
            openTo='day'
            views={['year', 'month', 'day']}
            slotProps={{
              toolbar: {
                hidden: true,
              },
            }}
          />
        </LocalizationProvider>
      </ThemeProvider>
    </div>
  );
}

export function DateRangePicker({
  date,
  onDateChange,
  className,
  label,
}: DateRangePickerProps) {
  const handleFromDateSelect = (selectedDate: Date | undefined) => {
    // Ensure we're passing a valid date
    const validDate =
      selectedDate instanceof Date && !isNaN(selectedDate.getTime())
        ? selectedDate
        : undefined;

    onDateChange?.({
      from: validDate!,
      to: date?.to,
    });
  };

  const handleToDateSelect = (selectedDate: Date | undefined) => {
    // Ensure we're passing a valid date
    const validDate =
      selectedDate instanceof Date && !isNaN(selectedDate.getTime())
        ? selectedDate
        : undefined;

    if (date?.from) {
      onDateChange?.({
        from: date.from,
        to: validDate,
      });
    }
  };

  // Format dates for display - ensure they're valid dates
  const fromDateFormatted =
    date?.from instanceof Date && !isNaN(date.from.getTime())
      ? format(date.from, 'MMM dd, yyyy')
      : '';
  const toDateFormatted =
    date?.to instanceof Date && !isNaN(date.to.getTime())
      ? format(date.to, 'MMM dd, yyyy')
      : '';

  return (
    <div className={cn('grid gap-4', className)}>
      {label && <Label className='text-slate-300 font-medium'>{label}</Label>}

      <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
        {/* From Date Calendar */}
        <CustomRangeCalendar
          selectedDate={date?.from}
          onDateSelect={handleFromDateSelect}
          label='From Date'
        />

        {/* To Date Calendar */}
        <CustomRangeCalendar
          selectedDate={date?.to}
          onDateSelect={handleToDateSelect}
          minDate={date?.from} // Ensure to date is not before from date
          label='To Date'
        />
      </div>

      {/* Date Range Display */}
      {date?.from && (
        <div className='p-3 bg-slate-800/60 backdrop-blur-sm rounded-lg border border-slate-700'>
          <div className='flex items-center space-x-2 text-sm text-slate-300'>
            <CalendarIcon className='h-4 w-4' />
            <span>
              {fromDateFormatted}
              {date.to && ` - ${toDateFormatted}`}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
