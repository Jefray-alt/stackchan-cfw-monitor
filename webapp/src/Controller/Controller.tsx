import { Badge, Box, Button, Group, Paper, ScrollArea, Text, ThemeIcon, Title } from '@mantine/core';
import {
  Bot,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  MicOff,
  Move,
  PhoneOff,
  Video,
  Volume2,
} from 'lucide-react';
import cameraSample from './camera-sample.jpg';
import classes from './Controller.module.css';

export function Controller() {
  return (
    <Box className={classes.page}>
      <Paper component="main" aria-labelledby="controller-title" className={classes.controller} withBorder>
        <Group component="header" justify="space-between" wrap="nowrap" className={classes.header}>
          <Group gap="xs" wrap="nowrap">
            <ThemeIcon size="lg" variant="default">
              <Bot size={20} aria-hidden="true" />
            </ThemeIcon>
            <Title id="controller-title" order={1} className={classes.title}>
              Dog Monitor
            </Title>
          </Group>
          <Badge variant="dot" color="green" aria-label="Sample connection status: Live">
            Live
          </Badge>
        </Group>

        <Box className={classes.body}>
          <Paper component="section" aria-labelledby="camera-title" className={classes.camera} withBorder>
            <Group gap="xs" wrap="nowrap" className={classes.cameraLabel}>
              <Video size={16} aria-hidden="true" />
              <Title id="camera-title" order={2} size="h6">
                StackChan camera
              </Title>
            </Group>
            <img
              className={classes.feed}
              src={cameraSample}
              alt="Sample camera view of a dog sleeping on its bed"
            />
          </Paper>

          <ScrollArea
            role="region"
            id="camera-movement"
            aria-labelledby="movement-title"
            className={classes.movement}
            classNames={{ content: classes.movementContent }}
            scrollbars="y"
            type="auto"
          >
            <Box className={classes.movementLayout}>
              <Title id="movement-title" order={2} size="h6">
                Pan / tilt
              </Title>
              <Box className={classes.joystick} aria-hidden="true">
                <ChevronUp size={14} className={classes.north} />
                <ChevronRight size={14} className={classes.east} />
                <ChevronDown size={14} className={classes.south} />
                <ChevronLeft size={14} className={classes.west} />
                <span className={classes.thumb} />
              </Box>
              <Text size="xs">Drag to look around</Text>
            </Box>
          </ScrollArea>

          <Box role="group" aria-label="Check-in controls" className={classes.controls}>
            <Button
              variant="default"
              leftSection={<Volume2 size={16} aria-hidden="true" />}
              classNames={{ section: classes.controlIcon }}
              aria-disabled="true"
              aria-pressed="true"
            >
              Listen on
            </Button>
            <Button
              variant="default"
              leftSection={<MicOff size={16} aria-hidden="true" />}
              classNames={{ section: classes.controlIcon }}
              aria-disabled="true"
              aria-pressed="false"
            >
              Mic muted
            </Button>
            <Button
              variant="default"
              leftSection={<Move size={16} aria-hidden="true" />}
              className={classes.panButton}
              visibleFrom="sm"
              aria-controls="camera-movement"
              aria-expanded="true"
              aria-disabled="true"
            >
              Pan / tilt
            </Button>
            <Button
              variant="default"
              leftSection={<PhoneOff size={16} aria-hidden="true" />}
              className={classes.endButton}
              classNames={{ section: classes.endIcon }}
              aria-disabled="true"
            >
              End check-in
            </Button>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
}
