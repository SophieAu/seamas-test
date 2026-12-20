// ../seamas/src/strings.ts
var strings = {
	altRequired: "Describe the image for people who can’t see it.",
	pageTitle: "Seamas",
	sidebar: {
		label: "Seamas",
		home: "Home",
		site: "Site",
		media: "Media",
		settings: "Settings"
	},
	media: {
		upload: "Upload an image",
		empty: "No images yet.",
		usedIn: "Used in",
		unused: "Not used anywhere",
		delete: "Delete",
		confirmDelete: (name) => `Delete “${name}”? This can’t be undone.`
	},
	home: {
		viewSite: "View the live site",
		recent: "Recently edited",
		noRecent: "Nothing edited yet."
	},
	entries: {
		create: "New entry",
		delete: "Delete",
		confirmDelete: (title) => `Delete “${title}”? This can’t be undone.`,
		confirmDeleteReferenced: (title, referencingTitles) => `Delete “${title}”? It’s linked from ${referencingTitles.join(", ")}, and those links will break. This can’t be undone.`,
		empty: "No entries yet.",
		draft: "Draft"
	},
	rename: {
		fileName: "File name",
		start: "Rename",
		save: "Rename",
		cancel: "Cancel",
		taken: "Another entry already has that name.",
		confirmUnsaved: "Renaming reloads the entry, so your unsaved changes will be lost. Rename anyway?"
	},
	editor: {
		save: "Save",
		saving: "Saving…",
		saved: "Saved",
		hasErrors: "Fix the marked fields to save.",
		body: "Body",
		noPreview: "This collection has no preview.",
		previewTitle: "Preview",
		confirmLeave: "You have unsaved changes. Leave anyway?"
	},
	list: {
		add: "Add",
		remove: "Remove",
		moveUp: "Move up",
		moveDown: "Move down",
		item: (label, position) => `${label} ${position}`
	},
	image: {
		uploading: "Uploading…",
		alt: "Alt text",
		none: "No image",
		choose: "Choose from media",
		cancel: "Cancel"
	},
	toolbar: {
		label: "Formatting",
		bold: "Bold",
		italic: "Italic",
		heading: "Heading",
		link: "Link",
		list: "List",
		center: "Center",
		youtube: "YouTube video"
	}
};
export { strings as t };
