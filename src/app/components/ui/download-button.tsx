import { Button, ButtonProps } from '@/app/components/ui/button';
import { Download } from 'lucide-react';
import { FC } from 'react';

interface DownloadButtonProps extends ButtonProps {
  fileName: string;
  filePath: string;
  label?: string;
  showIcon?: boolean;
}

/**
 * Reusable Download Button Component
 * 
 * Usage:
 * <DownloadButton 
 *   fileName="Notes-Unit1.pdf" 
 *   filePath="/pdfs/notes/unit1.pdf"
 *   label="Download PDF"
 * />
 */
export const DownloadButton: FC<DownloadButtonProps> = ({
  fileName,
  filePath,
  label = 'Download PDF',
  showIcon = true,
  ...buttonProps
}) => {
  const handleDownload = async () => {
    try {
      const response = await fetch(filePath);
      
      if (!response.ok) {
        console.error('Download failed:', response.statusText);
        alert(`Failed to download ${fileName}`);
        return;
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Download error:', error);
      alert('Error downloading file. Please try again.');
    }
  };

  return (
    <Button
      onClick={handleDownload}
      className={buttonProps.className}
      size={buttonProps.size}
      variant={buttonProps.variant}
    >
      {showIcon && <Download className="h-4 w-4 mr-2" />}
      {label}
    </Button>
  );
};
