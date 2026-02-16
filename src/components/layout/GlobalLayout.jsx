import React from 'react';
import TopBar from './TopBar';
import ContextHeader from './ContextHeader';
import ProofFooter from './ProofFooter';

const styles = {
    layout: {
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
    },
    mainContent: {
        display: 'flex',
        flex: 1,
        // height is managed by flex grow
    },
    workspace: {
        flex: 1, // 70% roughly, or remaining space
        padding: 'var(--s-40)',
        overflowY: 'auto',
    },
    secondary: {
        width: '30%',
        minWidth: '320px',
        borderLeft: '1px solid var(--c-border)',
        display: 'flex',
        flexDirection: 'column',
    }
};

export default function GlobalLayout({
    children,
    title,
    description,
    stepInfo,
    rightPanel
}) {
    return (
        <div style={styles.layout}>
            <TopBar
                currentStep={stepInfo?.current}
                totalSteps={stepInfo?.total}
                status={stepInfo?.status}
            />

            <ContextHeader title={title} description={description} />

            <main style={styles.mainContent}>
                <div style={styles.workspace}>
                    {children}
                </div>

                {/* Right Panel is passed as a prop or slot */}
                {rightPanel}
            </main>

            <ProofFooter />
        </div>
    );
}
