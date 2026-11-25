export interface Project {
    id: string;
    name: string;
    subtitle: string;
    status: string;
    domain: string;
    description: string;
    tags: string[];
    technicalDetails: string[];
    links: { label: string; href: string }[];
    roadmap?: string[];
}

export const projects: Project[] = [
    {
        id: 'human-robot-interface',
        name: 'Human-Robot Interface',
        subtitle: 'An open-source exploration of cognitive robotics and human-machine interaction.',
        status: 'Open Source',
        domain: 'Robotics & Autonomous Systems',
        description: 'Hosted under the ovidiupescar GitHub account and released under the MIT license, this software stack explores voice-based human-robot interaction through onboard processing, contextual information and robotics integration.',
        tags: ['ROS 2', 'Edge AI', 'Human-Robot Interaction', 'Cognitive Robotics'],
        technicalDetails: [
            'Jetson-side ROS 2 packages cover audio capture and playback, as well as Romanian and English speech synthesis.',
            'An ESP32-S3 drives the robot’s face display. A serial bridge connects the face firmware to the ROS 2 workspace.',
            'The workspace includes components for conversation state and context, alongside a Python bridge and a Hermes Agent adapter.',
        ],
        links: [{ label: 'View on GitHub', href: 'https://github.com/ovidiupescar/human-robot-interface' }],
    },
];
