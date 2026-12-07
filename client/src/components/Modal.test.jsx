import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Modal from './Modal';

describe('Modal Component Accessibility', () => {
  it('associates aria-labelledby with the unique title id for a single modal', () => {
    render(
      <Modal isOpen={true} onClose={vi.fn()} title="Primary Dialog">
        <p>Modal content</p>
      </Modal>
    );

    const dialog = screen.getByRole('dialog', { name: 'Primary Dialog' });
    expect(dialog).toBeInTheDocument();

    const heading = screen.getByRole('heading', { name: 'Primary Dialog' });
    expect(heading).toBeInTheDocument();
    expect(heading.id).toBeTruthy();
    expect(dialog.getAttribute('aria-labelledby')).toBe(heading.id);
  });

  it('generates distinct title IDs and correctly associated accessible names when two modals are mounted simultaneously', () => {
    render(
      <div>
        <Modal isOpen={true} onClose={vi.fn()} title="Parent Modal">
          <p>Parent body</p>
          <Modal isOpen={true} onClose={vi.fn()} title="Nested Modal">
            <p>Nested body</p>
          </Modal>
        </Modal>
      </div>
    );

    // Both dialogs must be independently accessible by name
    const parentDialog = screen.getByRole('dialog', { name: 'Parent Modal' });
    const nestedDialog = screen.getByRole('dialog', { name: 'Nested Modal' });

    expect(parentDialog).toBeInTheDocument();
    expect(nestedDialog).toBeInTheDocument();

    const parentHeading = screen.getByRole('heading', { name: 'Parent Modal' });
    const nestedHeading = screen.getByRole('heading', { name: 'Nested Modal' });

    // Distinct generated IDs
    expect(parentHeading.id).toBeTruthy();
    expect(nestedHeading.id).toBeTruthy();
    expect(parentHeading.id).not.toBe(nestedHeading.id);

    // Dialog aria-labelledby must point to its own heading ID
    expect(parentDialog.getAttribute('aria-labelledby')).toBe(parentHeading.id);
    expect(nestedDialog.getAttribute('aria-labelledby')).toBe(nestedHeading.id);
  });
});
