'use client';

import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, File, X, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface FileUploadProps {
  onFileChange: (files: File[]) => void;
  accept?: Record<string, string[]>;
  multiple?: boolean;
  maxSize?: number;
  className?: string;
  value?: File[];
}

export function FileUpload({
  onFileChange,
  accept = {
    'image/*': ['.png', '.jpg', '.jpeg'],
    'application/pdf': ['.pdf'],
  },
  multiple = false,
  maxSize = 10 * 1024 * 1024, // 10MB
  className,
  value = [],
}: FileUploadProps) {
  const [previews, setPreviews] = useState<string[]>([]);

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      onFileChange(acceptedFiles);

      // Generate previews for images
      const newPreviews: string[] = [];
      acceptedFiles.forEach((file) => {
        if (file.type && file.type.startsWith('image/')) {
          const reader = new FileReader();
          reader.onload = () => {
            newPreviews.push(reader.result as string);
            if (
              newPreviews.length ===
              acceptedFiles.filter((f) => f.type && f.type.startsWith('image/'))
                .length
            ) {
              setPreviews((prev) => [...prev, ...newPreviews]);
            }
          };
          reader.readAsDataURL(file);
        }
      });
    },
    [onFileChange]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept,
    multiple,
    maxSize,
  });

  const removeFile = (index: number) => {
    const newFiles = value.filter((_, i) => i !== index);
    onFileChange(newFiles);
    setPreviews((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className={cn('space-y-4', className)}>
      <div
        {...getRootProps()}
        className={cn(
          'border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors',
          isDragActive
            ? 'border-blue-500 bg-blue-500/10'
            : 'border-slate-600 bg-slate-800/60 hover:border-slate-500'
        )}
      >
        <input {...getInputProps()} />
        <Upload className='w-12 h-12 mx-auto mb-4 text-slate-400' />
        <p className='text-white font-semibold mb-2'>
          {isDragActive
            ? 'Drop files here'
            : 'Drop files here or click to browse'}
        </p>
        <p className='text-slate-400 text-sm'>
          Supports images and PDF files up to 10MB
        </p>
      </div>

      {value.length > 0 && (
        <div className='space-y-2'>
          <h4 className='text-white font-medium'>Uploaded Files:</h4>
          {value.map((file, index) => (
            <div
              key={index}
              className='flex items-center justify-between bg-slate-700/50 rounded-lg p-3'
            >
              <div className='flex items-center space-x-3'>
                <File className='w-5 h-5 text-slate-400' />
                <div>
                  <p className='text-white text-sm font-medium'>{file.name}</p>
                  <p className='text-slate-400 text-xs'>
                    {(file.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
              </div>
              <div className='flex items-center space-x-2'>
                {file.type &&
                  file.type.startsWith('image/') &&
                  previews[index] && (
                    <Button
                      variant='ghost'
                      size='sm'
                      onClick={() => window.open(previews[index], '_blank')}
                    >
                      <Eye className='w-4 h-4' />
                    </Button>
                  )}
                <Button
                  variant='ghost'
                  size='sm'
                  onClick={() => removeFile(index)}
                  className='text-red-400 hover:text-red-300'
                >
                  <X className='w-4 h-4' />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
