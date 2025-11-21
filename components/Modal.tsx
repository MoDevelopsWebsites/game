import { motion, AnimatePresence } from 'framer-motion';
import {
  backdropVariants,
  modalVariants,
  getSafeAnimationProps,
} from '@/config/motionConfig';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export const Modal = ({ isOpen, onClose, title, children }: ModalProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="modal-backdrop"
            onClick={onClose}
            {...getSafeAnimationProps({
              initial: 'hidden',
              animate: 'visible',
              exit: 'exit',
              variants: backdropVariants,
            })}
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'rgba(0, 0, 0, 0.5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 50,
            }}
          >
            <motion.div
              className="modal-content"
              onClick={(e) => e.stopPropagation()}
              {...getSafeAnimationProps({
                initial: 'hidden',
                animate: 'visible',
                exit: 'exit',
                variants: modalVariants,
              })}
              style={{
                backgroundColor: '#fff',
                borderRadius: '0.5rem',
                padding: '2rem',
                maxWidth: '500px',
                width: '90%',
                maxHeight: '80vh',
                overflow: 'auto',
              }}
            >
              <div className="modal-header" style={{ marginBottom: '1rem' }}>
                <h2 style={{ margin: 0, fontSize: '1.5rem' }}>{title}</h2>
                <button
                  onClick={onClose}
                  style={{
                    position: 'absolute',
                    top: '1rem',
                    right: '1rem',
                    background: 'none',
                    border: 'none',
                    fontSize: '1.5rem',
                    cursor: 'pointer',
                    color: '#6b7280',
                  }}
                >
                  ×
                </button>
              </div>
              <div className="modal-body">
                {children}
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
