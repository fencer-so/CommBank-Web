          <span>Add icon +</span>
        )}
      </button>

      {pickerOpen && (
        <div
          style={{
            position: 'absolute',
            zIndex: 1000,
            top: '100%',
            left: 0,
            marginTop: '8px',
          }}
          onClick={(event) => event.stopPropagation()}
        >
          <Picker
            theme={theme === 'dark' ? 'dark' : 'light'}
            showPreview={false}
            showSkinTones={false}
            onClick={handleEmojiSelect}
          />
        </div>
      )}
    </div>
  );
}

/** Display-only version for a goal card that should not open the picker. */
export function GoalIconDisplay({ icon, size = '5.5rem' }) {
  if (!icon) return null;

  return (
    <span
      role="img"
      aria-label="Goal icon"
      style={{ display: 'inline-block', fontSize: size, lineHeight: 1.1 }}
    >
      {icon}
    </span>
  );
}
