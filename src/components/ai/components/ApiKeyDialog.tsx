
import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';

interface ApiKeyDialogProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  apiKey: string;
  setApiKey: (apiKey: string) => void;
  handleSaveApiKey: () => void;
  title: string;
  description: string;
  placeholder: string;
  saveButtonText: string;
}

const ApiKeyDialog: React.FC<ApiKeyDialogProps> = ({
  isOpen,
  setIsOpen,
  apiKey,
  setApiKey,
  handleSaveApiKey,
  title,
  description,
  placeholder,
  saveButtonText
}) => {
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        <div className="py-4">
          <p className="text-sm text-gray-500 mb-4">
            {description}
          </p>
          <Textarea
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder={placeholder}
            className="w-full"
          />
        </div>
        <DialogFooter>
          <Button 
            onClick={handleSaveApiKey}
            className="bg-indigo-600 hover:bg-indigo-700"
          >
            {saveButtonText}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ApiKeyDialog;
