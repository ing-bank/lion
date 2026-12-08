/**
 * Behaviour entries for the documented use cases of `lion-input-file`
 * (`docs/components/input-file/use-cases.md`). One entry per `## ` section.
 *
 * Files are selected the way a user does it: a File is put in the native file input's `files` and a
 * `change` event is dispatched on that input. The helpers are repeated inside each check because a
 * check must be self-contained.
 */
import type { UseCaseBehaviour } from './types.ts';

export const inputFileBehaviours: Record<string, UseCaseBehaviour> = {
  // docs: "## Features" (use-cases.md:25). uploadOnSelect chooses between uploading on selection and
  // on form submit. On selection, file-list-changed fires with the new file; on submit, the selected
  // files stay in modelValue for the form to send.
  'use-case/input-file--features': {
    kind: 'behaviour',
    documented:
      'with uploadOnSelect a selection fires file-list-changed with the new file, and without it the selected file stays in modelValue for the form submit',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const native = within(documented, 'input')[0];
      const sampleFor = () => {
        const token = (documented.accept || '')
          .split(',')
          .map(t => t.trim())
          .find(Boolean);
        if (token && token.startsWith('.')) return new File(['hello'], `sample${token}`);
        if (token && token.includes('/')) return new File(['hello'], 'sample', { type: token });
        return new File(['hello'], 'sample.txt', { type: 'text/plain' });
      };
      const select = file => {
        const transfer = new DataTransfer();
        transfer.items.add(file);
        native.files = transfer.files;
        native.dispatchEvent(new Event('change', { bubbles: true }));
      };

      documented.uploadOnSelect = true;
      await settle();
      let newFiles = null;
      const onListChanged = ev => {
        newFiles = ev.detail.newFiles;
      };
      documented.addEventListener('file-list-changed', onListChanged);
      const first = sampleFor();
      select(first);
      await settle();
      documented.removeEventListener('file-list-changed', onListChanged);
      expect(newFiles, 'with uploadOnSelect, a selection fires file-list-changed').to.not.equal(null);
      expect(newFiles[0].name, 'the event carries the selected file').to.equal(first.name);

      documented.uploadOnSelect = false;
      await settle();
      const second = sampleFor();
      select(second);
      await settle();
      expect(
        documented.modelValue.map(file => file.name),
        'without uploadOnSelect the selected file is kept in modelValue for the form submit',
      ).to.include(second.name);
    },
  },

  // docs: "## Parameters" (use-cases.md:32). multiple is delegated to the native input, accept to its accept,
  // and max-file-size rejects larger files.
  'use-case/input-file--parameters': {
    kind: 'behaviour',
    documented:
      'multiple is delegated to the native file input, accept is set on it, and max-file-size rejects files that are larger',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const native = within(documented, 'input')[0];

      // multiple and accept are copied to the native input when the field is set up, so they are
      // asserted as mounted (the reference sets them in its markup), not toggled at runtime.
      expect(native.multiple, 'multiple is delegated to the native file input').to.equal(
        documented.multiple,
      );
      expect(native.accept, 'accept is set on the native input').to.equal(documented.accept);

      documented.accept = '';
      documented.maxFileSize = 2;
      await settle();
      // What "rejects" means in lion, and in the docs' own "Maximum File Size" example, which reads
      // ev.detail.newFiles: the file gets a FAIL upload response and is left out of file-list-changed. It stays in
      // modelValue (the docs' validator example reads invalid files from there), so modelValue is not asserted;
      // the old check required it to be absent from modelValue and failed every sample on that.
      const delivered = [];
      documented.addEventListener('file-list-changed', ev => {
        delivered.push(...ev.detail.newFiles.map(file => file.name));
      });
      const select = async (name, content) => {
        const transfer = new DataTransfer();
        transfer.items.add(new File([content], name, { type: 'text/plain' }));
        native.files = transfer.files;
        native.dispatchEvent(new Event('change', { bubbles: true }));
        await settle();
      };
      await select('too-big.txt', 'hello');
      const rejected = documented.uploadResponse?.find(entry => entry.name === 'too-big.txt');
      expect(rejected?.status, 'a file over max-file-size fails').to.equal('FAIL');
      expect(delivered, 'the file over max-file-size is not delivered in file-list-changed').to.not.include(
        'too-big.txt',
      );
      await select('small.txt', 'a');
      expect(delivered, 'a file within max-file-size is delivered in file-list-changed').to.include('small.txt');
    },
  },

  // docs: "## Events" (use-cases.md:89). model-value-changed and file-list-changed fire on selection,
  // file-removed fires on removal with the removed file, its status and its uploadResponse.
  'use-case/input-file--events': {
    kind: 'behaviour',
    documented:
      'selecting a file fires model-value-changed and file-list-changed, and removing it fires file-removed with the removed file, its status and uploadResponse',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const native = within(documented, 'input')[0];
      const file = new File(['hello'], 'events.txt', { type: 'text/plain' });
      let modelChanged = 0;
      let newFiles = null;
      let removed = null;
      const onModel = () => {
        modelChanged += 1;
      };
      const onAdded = ev => {
        newFiles = ev.detail.newFiles;
      };
      const onRemoved = ev => {
        removed = ev.detail;
      };
      documented.addEventListener('model-value-changed', onModel);
      documented.addEventListener('file-list-changed', onAdded);
      documented.addEventListener('file-removed', onRemoved);

      const transfer = new DataTransfer();
      transfer.items.add(file);
      native.files = transfer.files;
      native.dispatchEvent(new Event('change', { bubbles: true }));
      await settle();
      expect(modelChanged, 'model-value-changed fires on selection').to.be.above(0);
      expect(newFiles?.[0]?.name, 'file-list-changed carries the new file in newFiles').to.equal(
        file.name,
      );

      const removeButton = within(documented, '.selected__list__item__remove-button')[0];
      expect(removeButton, 'the selected file has a remove button').to.not.equal(undefined);
      removeButton.click();
      await settle();
      documented.removeEventListener('model-value-changed', onModel);
      documented.removeEventListener('file-list-changed', onAdded);
      documented.removeEventListener('file-removed', onRemoved);

      expect(removed, 'file-removed fires when the file is removed').to.not.equal(null);
      // The docs say a File; the event carries the file handle that wraps it.
      const removedName = removed.removedFile?.systemFile?.name ?? removed.removedFile?.name;
      expect(removedName, 'file-removed carries the removed file').to.equal(file.name);
      expect(removed, 'file-removed carries the status').to.have.property('status');
      expect(removed, 'file-removed carries the uploadResponse').to.have.property('uploadResponse');
    },
  },

  // docs: "## Usage" (use-cases.md:111). The basic upload: the new file comes in file-list-changed, and the
  // app reports the upload back through uploadResponse, which the field shows.
  'use-case/input-file--usage': {
    kind: 'behaviour',
    documented:
      'a selected file comes in file-list-changed, and an accepted file is recorded as SUCCESS in uploadResponse',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const native = within(documented, 'input')[0];
      const token = (documented.accept || '')
        .split(',')
        .map(t => t.trim())
        .find(Boolean);
      let file = new File(['hello'], 'sample.txt', { type: 'text/plain' });
      if (token && token.startsWith('.')) file = new File(['hello'], `sample${token}`);
      if (token && token.includes('/')) file = new File(['hello'], 'sample', { type: token });

      let newFiles = null;
      const onAdded = ev => {
        newFiles = ev.detail.newFiles;
      };
      documented.addEventListener('file-list-changed', onAdded);
      const transfer = new DataTransfer();
      transfer.items.add(file);
      native.files = transfer.files;
      native.dispatchEvent(new Event('change', { bubbles: true }));
      await settle();
      documented.removeEventListener('file-list-changed', onAdded);

      expect(newFiles?.[0]?.name, 'file-list-changed carries the new file').to.equal(file.name);
      const entry = documented.uploadResponse?.find(response => response.name === file.name);
      expect(entry?.status, 'the accepted file is recorded as SUCCESS').to.equal('SUCCESS');
    },
  },
};
